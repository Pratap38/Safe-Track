from django.db import models
from django.contrib.auth.models import AbstractUser
# Create your models here.

class CustomUser(AbstractUser):
    phone_Number=models.CharField(
        max_length=15,
        blank=True,
        null=True,
    )
    created_at=models.DateField(
        auto_now_add=True
    )
    def __str__(self):
        return  self.username