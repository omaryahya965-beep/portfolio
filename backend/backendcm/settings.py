
import os
import sys
from pathlib import Path
from urllib.parse import urlsplit

import dj_database_url
from django.core.exceptions import ImproperlyConfigured
from django.core.management.utils import get_random_secret_key
from dotenv import load_dotenv

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# True only for `manage.py test`.
TESTING = sys.argv[1:2] == ['test']

# Read before .env on purpose: a production address left in that file is never used.
DATABASE_URL = os.environ.get('DATABASE_URL', '').strip()

load_dotenv(BASE_DIR / '.env')

# Quick-start development settings - unsuitable for production
# See https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/

# Off unless it is switched on by name, so a missing variable can never expose debug pages.
DEBUG = os.environ.get('DEBUG', '').strip().lower() in ('true', '1') and not TESTING

SECRET_KEY = os.environ.get('SECRET_KEY', '').strip()
if DEBUG or TESTING:
    # A throwaway key. Restarting the local server signs local admin users out.
    SECRET_KEY = SECRET_KEY or get_random_secret_key()
elif len(SECRET_KEY) < 50 or SECRET_KEY.startswith('django-insecure-'):
    # The old fallback key is in the public git history and must never be accepted again.
    raise ImproperlyConfigured(
        'Set SECRET_KEY to a new random value of at least 50 characters. '
        'For local work, set DEBUG=True instead.'
    )

ALLOWED_HOSTS = [host.strip() for host in os.environ.get('ALLOWED_HOSTS', '').split(',') if host.strip()]
if not DEBUG and not TESTING:
    if not ALLOWED_HOSTS:
        raise ImproperlyConfigured('Set ALLOWED_HOSTS to the host name of this API.')
    if any(set(host) & set('*/: ') or host.startswith('.') for host in ALLOWED_HOSTS):
        raise ImproperlyConfigured(
            'ALLOWED_HOSTS takes exact host names separated by commas: no wildcards, https:// or ports.'
        )

    # Vercel ends HTTPS and sets this header itself. The admin's cookies then travel over HTTPS only.
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True


# Application definition

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'account',
    "corsheaders",
]

MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# CORS settings. Local addresses are allowed through DEBUG below, never in production.
CORS_ALLOWED_ORIGINS = [
    "https://omaryahya.vercel.app",
]

# The contact form is anonymous, so no other site ever needs to send cookies here.
CORS_ALLOW_CREDENTIALS = False

CORS_ALLOW_ALL_ORIGINS = DEBUG

CORS_ALLOW_HEADERS = [
    'accept',
    'accept-encoding',
    'authorization',
    'content-type',
    'dnt',
    'origin',
    'user-agent',
    'x-csrftoken',
    'x-requested-with',
]

ROOT_URLCONF = 'backendcm.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'backendcm.wsgi.application'


# Database
# https://docs.djangoproject.com/en/5.2/ref/settings/#databases

_SQLITE = {
    'ENGINE': 'django.db.backends.sqlite3',
    'NAME': BASE_DIR / 'db.sqlite3',
}
_remote = bool(DATABASE_URL) and urlsplit(DATABASE_URL).hostname not in (None, 'localhost', '127.0.0.1', '::1')

if TESTING or (DEBUG and not DATABASE_URL):
    # Tests always use SQLite in memory, whatever the environment says.
    DATABASES = {'default': _SQLITE}
elif not DATABASE_URL:
    # Without this, production would accept messages into a file that disappears.
    raise ImproperlyConfigured('Set DATABASE_URL in the environment. A value in .env is ignored.')
elif DEBUG and _remote:
    raise ImproperlyConfigured('DEBUG=True cannot be combined with a remote DATABASE_URL.')
else:
    DATABASES = {
        'default': dj_database_url.parse(DATABASE_URL, conn_max_age=600, ssl_require=_remote)
    }

# Every API view is closed unless it opens itself, and errors come back as plain JSON.
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': ['rest_framework.permissions.IsAdminUser'],
    'DEFAULT_RENDERER_CLASSES': ['rest_framework.renderers.JSONRenderer'],
}


# Password validation
# https://docs.djangoproject.com/en/5.2/ref/settings/#auth-password-validators

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


# Internationalization
# https://docs.djangoproject.com/en/5.2/topics/i18n/

LANGUAGE_CODE = 'en-us'

TIME_ZONE = 'UTC'

USE_I18N = True

USE_TZ = True


# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/5.2/howto/static-files/

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
WHITENOISE_USE_FINDERS = True
STORAGES = {
    "staticfiles": {
        "BACKEND": "django.contrib.staticfiles.storage.StaticFilesStorage",
    },
}

# Default primary key field type
# https://docs.djangoproject.com/en/5.2/ref/settings/#default-auto-field

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'
