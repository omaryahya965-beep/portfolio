from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import Resolver404, resolve

from .models import UserProfile

URL = '/api/contact/'
PRIVATE = 'the earlier private text'


class ContactPrivacyTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.stored = UserProfile.objects.create(name='Lina', email='lina@example.com', message=PRIVATE)

    def send(self, **data):
        return self.client.post(URL, data, content_type='application/json')

    def unchanged(self):
        self.stored.refresh_from_db()
        self.assertEqual((self.stored.name, self.stored.message), ('Lina', PRIVATE))
        self.assertEqual(UserProfile.objects.count(), 1)

    def test_accounts_endpoint_is_gone_for_everyone(self):
        staff = get_user_model().objects.create_superuser('staff', 'staff@example.com', 'x')
        for user in (None, staff):
            if user:
                self.client.force_login(user)
            for method in ('get', 'head', 'options', 'post', 'put', 'patch', 'delete'):
                for path in ('/api/accounts/', '/api/accounts', f'/api/accounts/{self.stored.pk}/'):
                    with self.subTest(method=method, path=path, staff=bool(user)):
                        response = getattr(self.client, method)(path)
                        self.assertEqual(response.status_code, 404)
                        self.assertNotIn(PRIVATE, response.content.decode())
        self.unchanged()

    def test_contact_is_the_only_api_route(self):
        self.assertEqual(resolve(URL).url_name, 'contact')
        for path in ('/api/', '/api/contact/1/', f'/api/contact/{self.stored.email}/'):
            with self.subTest(path=path), self.assertRaises(Resolver404):
                resolve(path)

    def test_contact_cannot_read_update_or_delete(self):
        for method in ('get', 'head', 'put', 'patch', 'delete'):
            with self.subTest(method=method):
                response = getattr(self.client, method)(URL)
                self.assertEqual(response.status_code, 405)
                self.assertNotIn(PRIVATE, response.content.decode())
        self.unchanged()

    def test_options_describes_nothing_private(self):
        response = self.client.options(URL)
        self.assertEqual(set(response['Allow'].split(', ')), {'POST', 'OPTIONS'})
        self.assertNotIn(PRIVATE, response.content.decode())

    def test_admin_needs_a_login(self):
        response = self.client.get('/admin/account/userprofile/')
        self.assertEqual(response.status_code, 302)
        self.assertIn('/admin/login/', response['Location'])

    def test_only_the_website_may_call_from_a_browser(self):
        for origin, allowed in (
            ('https://omaryahya.vercel.app', True),
            ('http://localhost:3000', False), ('https://example.com', False), ('null', False),
        ):
            with self.subTest(origin=origin):
                response = self.client.options(
                    URL, headers={'origin': origin, 'access-control-request-method': 'POST'}
                )
                self.assertEqual(response.get('Access-Control-Allow-Origin'), origin if allowed else None)
                self.assertNotIn('Access-Control-Allow-Credentials', response)

    def test_new_and_known_addresses_get_the_same_answer(self):
        new = self.send(name='Sami', email='sami@example.com', message='Hello')
        known = self.send(name='Someone', email='LINA@example.com', message='Hello')
        self.assertEqual((new.status_code, new.json()), (201, {'success': True, 'message': 'Message received.'}))
        self.assertEqual((known.status_code, known.json()), (new.status_code, new.json()))

    def test_a_stranger_cannot_replace_an_earlier_message(self):
        self.send(name='Someone', email='lina@example.com', message='Second')
        self.stored.refresh_from_db()
        self.assertEqual(self.stored.name, 'Lina')
        self.assertTrue(self.stored.message.startswith(PRIVATE))
        self.assertIn('Someone:\nSecond', self.stored.message)

    def test_extra_fields_are_ignored(self):
        self.send(id=self.stored.pk, pk=self.stored.pk, name='Sami', email='sami@example.com', message='Hello')
        self.stored.refresh_from_db()
        self.assertEqual((self.stored.email, self.stored.message), ('lina@example.com', PRIVATE))

    def test_bad_input_is_refused_and_stores_nothing(self):
        good = {'name': 'Sami', 'email': 'sami@example.com', 'message': 'Hello'}
        for change in (
            {'name': ''}, {'email': ''}, {'message': '  '}, {'email': 'nope'},
            {'name': 'x' * 101}, {'message': 'x' * 5001}, {'name': ['x']}, {'message': {'a': 1}},
        ):
            with self.subTest(change=str(change)[:40]):
                response = self.send(**{**good, **change})
                self.assertEqual(response.status_code, 400)
                self.assertFalse(response.json()['success'])
        self.assertEqual(self.client.post(URL, '[1]', content_type='application/json').status_code, 400)
        self.unchanged()

    def test_characters_postgres_cannot_store_are_removed(self):
        response = self.send(name='Sami\x00', email='sami@example.com', message='مرحبا\x00 \ud800 Hello')
        self.assertEqual(response.status_code, 201)
        stored = UserProfile.objects.get(email='sami@example.com')
        self.assertEqual((stored.name, stored.message), ('Sami', 'مرحبا  Hello'))
        self.assertEqual(self.send(name='\x00', email='x@example.com', message='Hello').status_code, 400)

    def test_stored_text_has_a_limit(self):
        UserProfile.objects.filter(pk=self.stored.pk).update(message='x' * 49990)
        response = self.send(name='Lina', email='lina@example.com', message='Hello')
        self.assertEqual(response.status_code, 429)
        self.stored.refresh_from_db()
        self.assertEqual(len(self.stored.message), 49990)
