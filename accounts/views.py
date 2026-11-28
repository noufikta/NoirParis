from django.shortcuts import render

# Create your views here.
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import RegisterSerializer


class RegisterView(generics.CreateAPIView):

    serializer_class = RegisterSerializer

    permission_classes = [
        permissions.AllowAny
    ]


class LogoutView(APIView):

    permission_classes = [
        permissions.IsAuthenticated
    ]

    def post(self, request):

        refresh_token = request.data.get("refresh")

        if not refresh_token:
            return Response(
                {"error": "Refresh token is required."},
                status=400
            )

        try:
            token = RefreshToken(refresh_token)

            if str(token["user_id"]) != str(request.user.pk):
                return Response(
                    {"error": "Invalid refresh token."},
                    status=400
                )

            token.blacklist()

            return Response(
                {"message": "Logged out successfully."}
            )

        except Exception:
            return Response(
                {"error": "Invalid or expired token."},
                status=400
            )


class ProfileView(APIView):

    permission_classes = [
        permissions.IsAuthenticated
    ]

    def get(self, request):

        return Response({
            "id": request.user.id,
            "username": request.user.username,
            "email": request.user.email,
            "phone": request.user.phone
        })