from django.urls import path

from .views import (
    SendMessage,
    LatestMessageView,
    MarkMessageReadView,
)

urlpatterns = [
    path("send/", SendMessage.as_view(), name="send-message"),
    path("latest/", LatestMessageView.as_view(), name="latest-message"),
    path("read/<int:message_id>/", MarkMessageReadView.as_view(), name="mark-message-read"),
]