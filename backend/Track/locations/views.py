from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from rest_framework import generics, permissions
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync


from .pagination import LocationPagination

from devices.models import Device,DeviceAccess
from .models import Location
from .serializers import LocationCreateSerializer,LocationHistory


class DeviceLocationIngest(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):

        # Get Authorization header
        auth_header = request.headers.get("Authorization")

        if not auth_header:
            return Response(
                {"error": "Authorization header missing"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Split Bearer and token
        try:
            token_type, api_key = auth_header.split()
        except ValueError:
            return Response(
                {"error": "Invalid Auth Format"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check Bearer type
        if token_type.lower() != "bearer":
            return Response(
                {"error": "Invalid token type"},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Find device using correct field name
        try:
            device = Device.objects.get(api_key=api_key)
        except Device.DoesNotExist:
            return Response(
                {"error": "Invalid API key"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Validate incoming data
        serializer = LocationCreateSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )

        # Create location
        Location.objects.create(
            device=device,
            latitude=serializer.validated_data["latitude"],
            longitude=serializer.validated_data["longitude"],
            batteryVoltage=serializer.validated_data.get("batteryVoltage"),
            wifiRssi=serializer.validated_data.get("wifiRssi"),
            status=serializer.validated_data.get("status", "GPS_OK"),
        )

        # Update device last seen
        device.last_Seen = timezone.now()
        device.save()

        return Response(
            {"message": "Location stored successfully"},
            status=status.HTTP_200_OK
        )
##device Location update
class DeviceLocationUpdateView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):

        # 🧱 1️⃣ BASIC PAYLOAD SIZE LIMIT
        if len(str(request.data)) > 500:
            return Response(
                {"error": "Payload too large"},
                status=status.HTTP_400_BAD_REQUEST
            )

        authHeader = request.headers.get("Authorization")

        if not authHeader:
            return Response(
                {"error": "Authorization header missing in update"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        try:
            token_type, api_key = authHeader.split()
        except ValueError:
            return Response(
                {"error": "Invalid Authorization format"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if token_type.lower() != "bearer":
            return Response(
                {"error": "Invalid token type"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            device = Device.objects.get(api_key=api_key)
        except Device.DoesNotExist:
            return Response(
                {"error": "Invalid API Key"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # 🧱 2️⃣ DEVICE ID DOUBLE VERIFICATION
        payload_device_id = request.data.get("device_id")

        if payload_device_id != device.device_id:
            return Response(
                {"error": "Device ID mismatch"},
                status=status.HTTP_403_FORBIDDEN
            )

        # 🧱 3️⃣ STRICT COORDINATE VALIDATION
        try:
            latitude = float(request.data.get("latitude"))
            longitude = float(request.data.get("longitude"))
        except (TypeError, ValueError):
            return Response(
                {"error": "Invalid latitude or longitude format"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not (-90 <= latitude <= 90):
            return Response(
                {"error": "Latitude out of range"},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not (-180 <= longitude <= 180):
            return Response(
                {"error": "Longitude out of range"},
                status=status.HTTP_400_BAD_REQUEST
            )

        batteryVoltage = request.data.get("batteryVoltage")
        wifiRssi = request.data.get("wifiRssi")
        location_status = request.data.get("status", "GPS_OK")

        # ✅ STORE ONLY VALIDATED DATA
        Location.objects.create(
            device=device,
            latitude=latitude,
            longitude=longitude,
            batteryVoltage=batteryVoltage,
            wifiRssi=wifiRssi,
            status=location_status,
        )
        # 🟢 WebSocket live broadcast

        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            f"device_{device.id}",
            {
                "type": "send_location_update",
                "data": {
                    "latitude": latitude,
                    "longitude": longitude,
                    "batteryVoltage": batteryVoltage,
                    "wifiRssi": wifiRssi,
                    "status": location_status
                }
            }
        )

        device.last_Seen = timezone.now()
        device.save()

        return Response(
            {"message": "Location updated successfully"},
            status=status.HTTP_200_OK
        )
class LocationHistoryView(generics.ListAPIView):
    serializer_class=LocationHistory
    permission_classes = []
    pagination_class=LocationPagination

    def get_queryset(self):
        device_id=self.request.query_params.get("device_id")
        if not device_id:
            return Location.objects.none()
        try:
            device=Device.objects.get(id=device_id)
        except Device.DoesNotExist:
            return Location.objects.none()
        
        user=self.request.user

        is_owner=device.owner==user
        is_shared=DeviceAccess.objects.filter(
            device=device,
            user=user

        ).exists()

        if not (is_owner or is_shared):
            return Location.objects.none()
        return Location.objects.filter(device=device).order_by("-created_at")
    