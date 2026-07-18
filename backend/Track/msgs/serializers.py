from rest_framework import serializers
from .models import DeviceMessage

class SendMessagesSerializer(serializers.ModelSerializer):
    deviceId=serializers.CharField(write_only=True)
    class Meta:
        model=DeviceMessage
        fields=["deviceId","text"]

class LatestMessageSerializer(serializers.ModelSerializer):
    senderName=serializers.CharField(source="sender.get_full_name",read_only=True)
    class Meta:
        model=DeviceMessage
        fields=[
            "id",
            "senderName",
            "text",
            "created_at"
        ]