from django.shortcuts import render
from rest_framework import generics
from .models import user
from .serializers import UserSerializers

class UserListCreateView(generics.ListCreateAPIView):
    queryset = user.objects.all()
    serializer_class = UserSerializers