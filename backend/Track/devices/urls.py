from django.urls import path
from .views import ShareDeviceView,DeviceListView,DeviceDetailView,DeviceCreateView,PublicDeviceShare

urlpatterns = [
     path('', DeviceListView.as_view()),
    path('add/', DeviceCreateView.as_view()),
    path('share/', ShareDeviceView.as_view()),
     path('<str:device_id>/public/', PublicDeviceShare.as_view()), 
    path('<int:id>/', DeviceDetailView.as_view()),
]