from django.urls import path
from . import views

# Submission only. Stored messages are read in the Django admin, never through the API.
urlpatterns = [
    path('contact/', views.contact, name='contact'),
]
