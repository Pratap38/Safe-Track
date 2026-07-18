from rest_framework import generics, permissions
from .models import DeviceAccess,Device
from locations.models import Location
from django.db.models import Q
from .serializers import DeviceAccesssSerialiser,DeviceSerializer,DeviceCreateSerializer
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

@method_decorator(csrf_exempt, name='dispatch')
class ShareDeviceView(generics.CreateAPIView):
    serializer_class = DeviceAccesssSerialiser
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_context(self):
        return {"request": self.request}
    
##get the device list avil
class DeviceListView(generics.ListAPIView):

    serializer_class = DeviceSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        owned = Device.objects.filter(owner=user)              ##check krega owner and user equal ho 
        shared = Device.objects.filter(access_list__user=user)  ##share wala ke liye

        return (owned | shared).distinct()

class DeviceCreateView(generics.CreateAPIView):

    serializer_class = DeviceCreateSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_context(self):
        return {"request": self.request}
    
## device id ke liye
class DeviceDetailView(generics.RetrieveAPIView):

    serializer_class = DeviceSerializer
    permission_classes = [permissions.IsAuthenticated]
    lookup_field = "id"

    def get_queryset(self):
        user = self.request.user

        owned = Device.objects.filter(owner=user)
        shared = Device.objects.filter(access_list__user=user)

        return (owned | shared).distinct()


class PublicDeviceShare(APIView):
    permissionClass=[AllowAny]
    def get(self,request,device_id):
        try:
            device=Device.objects.get(deviceID=device_id)
        except Device.DoesNotExist:
            return Response({"error":"Device not Found"}, status=status.HTTP_404_NOT_FOUND)
        latest = Location.objects.filter(device=device).order_by("-created_at").first()
        if not latest:
            return Response({"error": "No location data yet"}, status=status.HTTP_404_NOT_FOUND)

        return Response({
            "deviceID":       device.deviceID,
            "name":           device.name,
            "latitude":       latest.latitude,
            "longitude":      latest.longitude,
            "batteryVoltage": latest.batteryVoltage,
            "last_Seen":      device.last_Seen,
        })