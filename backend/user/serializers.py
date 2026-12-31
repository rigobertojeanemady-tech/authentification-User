from rest_framework import serializers
from .models import user

class UserSerializers(serializers.ModelSerializer):
    class Meta:
        model = user
        fields = ["id", "name","email", "password", "solde"]
        read_only_fields = ["id"]