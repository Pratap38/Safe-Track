from django.urls import path
from .consumers import DeviceConsumer,PublicDeviceConsumer

print("✅ devices websocket routing loaded")

websocket_urlpatterns = [
    path("ws/device/<int:device_id>/", DeviceConsumer.as_asgi()),
    path("ws/shared-device/<str:device_id>/", PublicDeviceConsumer.as_asgi()),
]