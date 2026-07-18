from rest_framework import serializers
from .models import Location


class LocationCreateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Location
        fields = [
            "latitude",
            "longitude",
            "batteryVoltage",
            "wifiRssi",
            "status",
        ]
class LocationContent(serializers.ModelSerializer):
    class Meta:
        model=Location
        fields=[
            "latitude",
            "longitude",
            "batteryVoltage",
            "wifiRssi",
            "status",
            "created_at"
        ]

class LocationHistory(serializers.ModelSerializer):
    class Meta:
        model=Location
        fields=[
            "id",
            "latitude",
            "longitude",
            "batteryVoltage",
            "wifiRssi",
            "status",
            'created_at'
        ]