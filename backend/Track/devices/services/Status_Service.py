from django.utils import timezone
from datetime import timedelta

class DeviceStatusService:
    ONLINE_THRESHOLD=90

    @staticmethod
    def get_onlineStatus(device):
        if not device.last_Seen:
            return "OFFLINE"
        now=timezone.now()
        timeDifference=now-device.last_Seen
        if timeDifference<timedelta(seconds=DeviceStatusService.ONLINE_THRESHOLD):
            return"ONLINE"
        return "OFFLINE"
