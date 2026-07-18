from channels.generic.websocket import AsyncWebsocketConsumer
import json


class DeviceConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.device_id = self.scope["url_route"]["kwargs"]["device_id"]
        self.group_name = f"device_{self.device_id}"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

    async def send_location_update(self, event):

        await self.send(text_data=json.dumps(event["data"]))


class PublicDeviceConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.device_id = self.scope["url_route"]["kwargs"]["device_id"]
        self.group_name = f"device_{self.device_id}"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )
        await self.accept()
    async def disconnect(self, code):
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )
    async def sendLocationUpdate(self,event):
        data=event["data"]
        safe = {
            "latitude":       data.get("latitude"),
            "longitude":      data.get("longitude"),
            "batteryVoltage": data.get("batteryVoltage"),
            "last_Seen":      data.get("last_Seen"),
        }
        await self.send(text_data=json.dumps(safe))
