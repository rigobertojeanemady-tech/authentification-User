from django.contrib import admin
from django.urls import path
from . import views

urlpatterns = [
    path("user/", views.UserListCreateView.as_view() )
]
