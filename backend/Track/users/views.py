# from django.shortcuts import render
# from .models import CustomUser
# from .serializers import RegisterSerializer
# from rest_framework import generics
# from django.contrib.auth import authenticate,login
# from rest_framework.response import Response
# from rest_framework.views import APIView
# from rest_framework import status
# from django.utils.decorators import method_decorator
# from django.views.decorators.csrf import csrf_exempt
# # Create your views here.


# class RegisterView(generics.CreateAPIView):
#     queryset=CustomUser.objects.all()
#     serializer_class=RegisterSerializer
# @method_decorator(csrf_exempt, name='dispatch')
# class LoginView(APIView):

#     def post(self, request):

#         username = request.data.get("username")
#         password = request.data.get("password")

#         user = authenticate(request, username=username, password=password)

#         if user is not None:
#             login(request, user)
#             return Response({"message": "Login successful"}, status=200)

#         return Response({"message": "Invalid credentials"}, status=400)
from django.shortcuts import render
from .models import CustomUser
from .serializers import RegisterSerializer
from rest_framework import generics
from django.contrib.auth import authenticate
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework_simplejwt.tokens import RefreshToken


class RegisterView(generics.CreateAPIView):
    queryset = CustomUser.objects.all()
    serializer_class = RegisterSerializer


@method_decorator(csrf_exempt, name='dispatch')
class LoginView(APIView):

    def post(self, request):

        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(request, username=username, password=password)

        if user is not None:

            refresh = RefreshToken.for_user(user)

            return Response({
                "access": str(refresh.access_token),
                "refresh": str(refresh)
            }, status=status.HTTP_200_OK)

        return Response({
            "message": "Invalid credentials"
        }, status=status.HTTP_401_UNAUTHORIZED)