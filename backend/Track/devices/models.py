import uuid
import secrets
from django.conf import settings
from django.db import models

class Device(models.Model):
    ##unique idenfication genrate krenge ab
    deviceID=models.CharField(
        max_length=50,
        unique=True,

    )
    api_key=models.CharField(
        max_length=65,
        unique=True,
        editable=False
    )
    owner=models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="devices"
    )

    name=models.CharField(
        max_length=100
    )
    last_Seen=models.DateTimeField(
        null=True,
        blank=True
    )
    created_at=models.DateTimeField(
        auto_now_add=True
    )
    def save(self,*args,**kwargs):

        if not self.api_key:
            self.api_key=secrets.token_hex(32)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name}({self.deviceID})"

class DeviceAccess(models.Model):
    RolesChoice=(
        ('viewer','Viewer'),
        ('admin','Admin'),
    )
    device=models.ForeignKey(
        Device,
        on_delete=models.CASCADE,
        related_name="access_list"
    )
    user=models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="shared_devices"

    )
    role=models.CharField(
        max_length=10,
        choices=RolesChoice,
        default='viewer'
    )
    created_at=models.DateTimeField (
        auto_now_add=True
    )
    class Meta:
        unique_together = ('device', 'user')
    def __str__(self):
        return f"{self.user.username} → {self.device.deviceID} ({self.role})"
