from django.contrib import admin
from .models import Device,DeviceAccess


@admin.register(Device)
class DeviceAdmin(admin.ModelAdmin):

    list_display = (
        "deviceID",
        "name",
        "owner",
        "last_Seen",
        "created_at",
    )

    readonly_fields = ("api_key", "created_at")
@admin.register(DeviceAccess)
class DeviceAccessAdmin(admin.ModelAdmin):
    list_display = ("device", "user", "role", "created_at")