from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import transaction
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import UserProfile

NAME_LIMIT = 100
EMAIL_LIMIT = 254
MESSAGE_LIMIT = 5000
# One address can write again. This keeps its stored text from growing without end.
STORED_LIMIT = 50000


def _text(value):
    if not isinstance(value, str):
        return ''
    # PostgreSQL cannot store null characters or broken Unicode. Without this they end in a server error.
    return value.encode('utf-8', 'ignore').decode('utf-8').replace('\x00', '').strip()


def _refused(message, code=status.HTTP_400_BAD_REQUEST):
    return Response({'success': False, 'message': message}, status=code)


@api_view(['POST'])
@authentication_classes([])
@permission_classes([AllowAny])
def contact(request):
    """
    Stores a contact message. The answer is the same for new and known addresses
    and never contains anything that is stored.
    """
    data = request.data if hasattr(request.data, 'get') else {}
    name = _text(data.get('name'))
    email = _text(data.get('email')).lower()
    message = _text(data.get('message'))

    if not name or not email or not message:
        return _refused('name, email, and message are required.')
    if len(name) > NAME_LIMIT or len(email) > EMAIL_LIMIT or len(message) > MESSAGE_LIMIT:
        return _refused('One of the fields is too long.')
    try:
        validate_email(email)
    except ValidationError:
        return _refused('Enter a valid email address.')

    with transaction.atomic():
        profile, created = UserProfile.objects.select_for_update().get_or_create(
            email=email, defaults={'name': name, 'message': message}
        )
        if not created:
            # Anyone can type someone else's address, so an earlier message is added to, never replaced.
            sender = '' if name == profile.name else f'{name}:\n'
            combined = f'{profile.message or ""}\n\n---\n\n{sender}{message}'
            if len(combined) > STORED_LIMIT:
                return _refused('Too many messages. Please write by email.', status.HTTP_429_TOO_MANY_REQUESTS)
            profile.message = combined
            profile.save(update_fields=['message'])

    return Response({'success': True, 'message': 'Message received.'}, status=status.HTTP_201_CREATED)
