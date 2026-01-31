from rest_framework import serializers
from .models import *


class UserSerializer(serializers.ModelSerializer):
    confirm_password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ["id", "username", "email", "gender", "password", "confirm_password"]
        extra_kwargs = {
            "password": {"write_only": True}
        }
        
        def validate(self, data):
            if data["password"] != data["confirm_password"]:
                raise serializers.ValidationError("Password and confirm passwords are not the same!")
            return data
        
        def create(self, validated_data):
            validated_data.pop("confirm_password")
            user = User.objects.create_user(
                username=validated_data["username"],
                email=validated_data.get("email"),
                gender=validated_data.get("gender"),
                password=validated_data["password"]
            )
            return user