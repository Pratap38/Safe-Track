from django.db import models
from devices.models import Device
# Create your models here.
class Location(models.Model):
    device=models.ForeignKey(
        Device,
        on_delete=models.CASCADE,
        related_name="location",
        db_index=True,


    )
    latitude=models.FloatField(db_index=True)
    longitude=models.FloatField(db_index=True)

    batteryVoltage=models.FloatField(null=True,blank=True)
    wifiRssi=models.IntegerField(null=True,blank=True)

    status=models.CharField(
        max_length=20,
        default="GPS_OK",
        db_index=True
    )
    created_at=models.DateTimeField(
        auto_now_add=True,
        db_index=True
    )
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['device', 'created_at']),
        ]

    def __str__(self):
        return f"{self.device.deviceID} @ {self.created_at}"