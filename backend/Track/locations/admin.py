from django.contrib import admin
from .models import Location


@admin.register(Location)
class LocationAdmin(admin.ModelAdmin):
    list_display = (
        "device",
        "latitude",
        "longitude",
        "batteryVoltage",
        "wifiRssi",
        "status",
        "created_at",
    )
    list_filter = ("status", "device")
    search_fields = ("device__device_id",)