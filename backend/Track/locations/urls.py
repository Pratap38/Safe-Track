from django.urls import path
from .views import DeviceLocationIngest,DeviceLocationUpdateView,LocationHistoryView

urlpatterns = [
    path("v1/location/", DeviceLocationIngest.as_view(), name="device-location"),
     path('update/', DeviceLocationUpdateView.as_view(), name='location-update'),
     path('history/',LocationHistoryView.as_view(),name="location-history")
]