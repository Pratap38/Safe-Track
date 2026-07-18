# from rest_framework import serializers
# from .models import Device, DeviceAccess
# from django.contrib.auth import get_user_model
# from locations.models import Location
# from locations.serializers import LocationContent

# User=get_user_model()

# class DeviceAccesssSerialiser(serializers.ModelSerializer):

#       userEmail = serializers.EmailField(write_only=True)
#       class Meta:
#             model=DeviceAccess
#             fields=['id','device','userEmail','role']
#       def create(self,validate_data):
#             email=validate_data.pop('userEmail')
#             try:
#                   user=User.objects.get(email=email)
#             except User.DoesNotExist:
#                   raise serializers.ValidationError("User with this email does not exist.")
            
#             device=validate_data['device']

#             if device.owner!=self.context['request'].user :
#                   raise serializers.ValidationError("Only owner can share")
#             access=DeviceAccess.objects.create(
#                   device=device,
#                   user=user,
#                   role=validate_data.get('role','viewer')
#             )

#             return access
# class DeviceSerializer(serializers.ModelSerializer):

#     owner = serializers.ReadOnlyField(source="owner.username")

#     OnlineStatus=serializers.SerializerMethodField()
#     BatteryState=serializers.SerializerMethodField()

#     Last_Location=serializers.SerializerMethodField()

    



#     class Meta:
#         model = Device
#         fields = [
#             "id",
#             "deviceID",
#             "name",
#             "owner",
#             "OnlineStatus",
#             "BatteryState",
#             "Last_Location",
#             "last_Seen",
#             "created_at",
#         ]
# ##device create serializer
# class DeviceCreateSerializer(serializers.ModelSerializer):

#     class Meta:
#         model = Device
#         fields = ["deviceID", "name"]

#     def create(self, validated_data):
#         user = self.context["request"].user

#         device = Device.objects.create(
#             owner=user,
#             **validated_data
#         )
#         return device


from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.utils import timezone
from datetime import timedelta
from devices.services.Status_Service import DeviceStatusService
from .models import Device, DeviceAccess
from locations.models import Location
from locations.serializers import LocationContent

User = get_user_model()


# ======================================================
# DEVICE ACCESS SERIALIZER
# ======================================================

class DeviceAccesssSerialiser(serializers.ModelSerializer):

    userEmail = serializers.EmailField(write_only=True)

    class Meta:
        model = DeviceAccess
        fields = ['id', 'device', 'userEmail', 'role']

    def create(self, validated_data):

        email = validated_data.pop('userEmail')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError(
                "User with this email does not exist."
            )

        device = validated_data['device']

        if device.owner != self.context['request'].user:
            raise serializers.ValidationError(
                "Only owner can share"
            )

        access = DeviceAccess.objects.create(
            device=device,
            user=user,
            role=validated_data.get('role', 'viewer')
        )

        return access


# ======================================================
# DEVICE SERIALIZER
# ======================================================

class DeviceSerializer(serializers.ModelSerializer):

    owner = serializers.ReadOnlyField(source="owner.username")

    OnlineStatus = serializers.SerializerMethodField()
    BatteryState = serializers.SerializerMethodField()
    Last_Location = serializers.SerializerMethodField()

    # -------------------------------
    # 🟢 ONLINE STATUS (Heartbeat)
    # -------------------------------

    def get_OnlineStatus(self, obj):
        return DeviceStatusService.get_onlineStatus(obj)

    # -------------------------------
    # 🟢 BATTERY STATE LOGIC
    # -------------------------------

    def get_BatteryState(self, obj):

        latest = obj.location.first()

        if not latest or latest.batteryVoltage is None:
            return "UNKNOWN"

        voltage = latest.batteryVoltage

        if voltage >= 3.8:
            return "GOOD"
        elif voltage >= 3.5:
            return "MEDIUM"
        else:
            return "LOW"

    # -------------------------------
    # 🟢 NESTED LAST LOCATION
    # -------------------------------

    def get_Last_Location(self, obj):

        latest = obj.location.first()

        if not latest:
            return None

        return LocationContent(latest).data

    class Meta:
        model = Device
        fields = [
            "id",
            "deviceID",
            "name",
            "owner",
            "OnlineStatus",
            "BatteryState",
            "Last_Location",
            "last_Seen",
            "created_at",
        ]


# ======================================================
# DEVICE CREATE SERIALIZER
# ======================================================

class DeviceCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Device
        fields = ["deviceID", "name"]

    def create(self, validated_data):

        user = self.context["request"].user

        device = Device.objects.create(
            owner=user,
            **validated_data
        )

        return device