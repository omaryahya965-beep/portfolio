"""Loads settings.py in a separate process for each environment. No database is ever contacted."""
import json
import os
import subprocess
import sys
from pathlib import Path

from django.conf import settings
from django.db import connection
from django.test import SimpleTestCase, TestCase

BACKEND = Path(__file__).resolve().parent.parent
REMOTE = 'postgresql://user:pass@db.invalid/live'
PRODUCTION = {
    'SECRET_KEY': 'k3' * 30,
    'ALLOWED_HOSTS': 'api.example.com',
    'DATABASE_URL': REMOTE,
}
SCRIPT = '''
import json, os, sys, dotenv
sys.argv = json.loads(sys.argv[1])
dotenv.load_dotenv = lambda *a, **k: [os.environ.setdefault(*i) for i in json.loads(os.environ["FAKE_DOTENV"]).items()]
from django.core.exceptions import ImproperlyConfigured
try:
    from backendcm import settings as s
    db = s.DATABASES["default"]
    print(json.dumps({"debug": s.DEBUG, "engine": db["ENGINE"], "host": db.get("HOST") or "", "key": s.SECRET_KEY}))
except ImproperlyConfigured as error:
    print(json.dumps({"error": str(error)}))
'''


def load(env=None, dotenv=None, argv=('manage.py', 'runserver')):
    clean = {k: v for k, v in os.environ.items() if k not in ('DEBUG', *PRODUCTION)}
    result = subprocess.run(
        [sys.executable, '-c', SCRIPT, json.dumps(list(argv))],
        cwd=BACKEND, capture_output=True, text=True, check=True, timeout=60,
        env={**clean, **(env or {}), 'FAKE_DOTENV': json.dumps(dotenv or {})},
    )
    return json.loads(result.stdout)


class SettingsTests(SimpleTestCase):
    def refused(self, name, *args, **kwargs):
        self.assertIn(name, load(*args, **kwargs).get('error', ''))

    def test_production_loads_with_debug_off(self):
        result = load(PRODUCTION)
        self.assertEqual((result['debug'], result['host']), (False, 'db.invalid'))

    def test_only_an_explicit_true_turns_debug_on(self):
        for value in ('', 'False', 'false', '0', 'no', 'yes please'):
            with self.subTest(value=value):
                self.assertIs(load({**PRODUCTION, 'DEBUG': value})['debug'], False)

    def test_production_needs_its_own_secret_key(self):
        for key in ('', 'short', 'django-insecure-' + 'x' * 60):
            with self.subTest(key=key[:16]):
                self.refused('SECRET_KEY', {**PRODUCTION, 'SECRET_KEY': key})

    def test_production_needs_exact_hosts(self):
        for hosts in ('', ' , ', '*', '.vercel.app', 'api.example.com,*', 'https://api.example.com', 'api.example.com:443'):
            with self.subTest(hosts=hosts):
                self.refused('ALLOWED_HOSTS', {**PRODUCTION, 'ALLOWED_HOSTS': hosts})

    def test_production_needs_a_database(self):
        self.refused('DATABASE_URL', {**PRODUCTION, 'DATABASE_URL': ''})

    def test_a_database_in_the_env_file_is_ignored(self):
        self.assertIn('sqlite3', load(dotenv={'DEBUG': 'True', 'DATABASE_URL': REMOTE})['engine'])
        self.refused('DATABASE_URL', {**PRODUCTION, 'DATABASE_URL': ''}, dotenv={'DATABASE_URL': REMOTE})

    def test_debug_refuses_a_remote_database(self):
        self.refused('remote DATABASE_URL', {'DEBUG': 'True', 'DATABASE_URL': REMOTE})

    def test_local_development_works_without_configuration(self):
        first, second = load({'DEBUG': 'True'}), load({'DEBUG': 'True'})
        self.assertIn('sqlite3', first['engine'])
        self.assertNotEqual(first['key'], second['key'])

    def test_tests_never_use_a_configured_database(self):
        for env in (PRODUCTION, {'DEBUG': 'True', 'DATABASE_URL': REMOTE}):
            with self.subTest(debug=env.get('DEBUG')):
                self.assertIn('sqlite3', load(env, argv=('manage.py', 'test'))['engine'])


class ThisTestRunTests(TestCase):
    def test_runs_in_memory(self):
        self.assertEqual(connection.vendor, 'sqlite')
        self.assertIn('memory', str(connection.settings_dict['NAME']))
        self.assertFalse(settings.DEBUG)
