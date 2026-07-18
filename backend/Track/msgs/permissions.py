from devices.models import DeviceAccess


def has_device_access(user, device):
    """
    Returns True if the user owns the device
    or has shared access.
    """

    # Device Owner
    if device.owner == user:
        return True

    # Shared User
    return DeviceAccess.objects.filter(
        device=device,
        user=user
    ).exists()