from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):

    GENDER_CHOICES = [
        ("M", "Male"),
        ("F", "Female"),
        ("O", "Others"),
    ]

    email = models.EmailField(unique=True, null=True)
    gender = models.CharField(
        max_length=1,
        choices=GENDER_CHOICES,
        default="M"
    )

    def __str__(self):
        return self.username

