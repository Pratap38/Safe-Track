from django.db.models.signals import post_save
from django.dispatch import receiver
from django.utils import timezone
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

from .models import Location


@receiver(post_save, sender=Location)
def broadcast_location_update(sender, instance, created, **kwargs):
    print("🔥 SIGNAL FIRED")

    if not created:
        return

    # 🔥 Update heartbeat (match your model field: last_Seen)
    device = instance.device
    device.last_Seen = timezone.now()
    device.save(update_fields=["last_Seen"])

    channel_layer = get_channel_layer()
    group_name = f"device_{device.id}"

    data = {
        "deviceID": device.deviceID,
        "latitude": instance.latitude,
        "longitude": instance.longitude,
        "batteryVoltage": instance.batteryVoltage,
        "wifiRssi": instance.wifiRssi,
        "status": instance.status,
    }

    async_to_sync(channel_layer.group_send)(
        group_name,
        {
            "type": "send_location_update",
            "data": data,
        }
    )