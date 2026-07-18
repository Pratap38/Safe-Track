from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from devices.models import Device, DeviceAccess
from .models import DeviceMessage
from .serializers import SendMessagesSerializer,LatestMessageSerializer
from .permissions import has_device_access


class SendMessage(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = SendMessagesSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        device_id = serializer.validated_data["deviceId"]
        text = serializer.validated_data["text"]

        try:
            device = Device.objects.get(deviceID=device_id)
        except Device.DoesNotExist:
            return Response(
                {"error": "Device not found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        if not has_device_access(request.user, device):
            return Response(
                {"error": "You do not have permission to access this device."},
                status=status.HTTP_403_FORBIDDEN,
            )

        DeviceMessage.objects.create(
            device=device,
            sender=request.user,
            text=text,
        )

        return Response(
            {"message": "Message sent successfully"},
            status=status.HTTP_201_CREATED,
        )
        
class LatestMessageView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        auth_header = request.headers.get("Authorization")
        if not auth_header:
            return Response({"error": "Authorization header missing"}, status=status.HTTP_401_UNAUTHORIZED)
        try:
            token_type, api_key = auth_header.split()
            if token_type.lower() != "bearer":
                raise ValueError()
        except ValueError:
            return Response({"error": "Invalid Auth Format"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            device = Device.objects.get(api_key=api_key)
        except Device.DoesNotExist:
            return Response({"error": "Invalid API key"}, status=status.HTTP_401_UNAUTHORIZED)

        message = (
            DeviceMessage.objects
            .filter(
                device=device,
                is_read=False
            )
            .order_by("created_at")
            .first()
        )

        if not message:
            return Response(
                {"message": None},
                status=status.HTTP_200_OK,
            )

        serializer = LatestMessageSerializer(message)
        data = serializer.data

        return Response({
            "message": {
                "id": data["id"],
                "text": data["text"],
                "sender_name": data.get("senderName", ""),
                "created_at": data["created_at"]
            }
        })
    
class MarkMessageReadView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request, message_id):
        auth_header = request.headers.get("Authorization")
        if not auth_header:
            return Response({"error": "Authorization header missing"}, status=status.HTTP_401_UNAUTHORIZED)
        try:
            token_type, api_key = auth_header.split()
            if token_type.lower() != "bearer":
                raise ValueError()
        except ValueError:
            return Response({"error": "Invalid Auth Format"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            device = Device.objects.get(api_key=api_key)
        except Device.DoesNotExist:
            return Response({"error": "Invalid API key"}, status=status.HTTP_401_UNAUTHORIZED)

        try:
            message = DeviceMessage.objects.get(pk=message_id)
        except DeviceMessage.DoesNotExist:
            return Response(
                {"error": "Message not found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        if message.device != device:
            return Response(
                {"error": "Permission denied"},
                status=status.HTTP_403_FORBIDDEN,
            )

        if message.is_read:
            return Response(
                {"message": "Already marked as read"},
                status=status.HTTP_200_OK,
            )

        message.is_read = True
        message.save(update_fields=["is_read"])

        return Response(
            {"message": "Message marked as read"},
            status=status.HTTP_200_OK,
        )