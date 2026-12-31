from django.contrib.auth.models import User
from rest_framework import serializers


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'} )
    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        # if you use User.objects.create(), it will save the password as a plain text, then you have to use set_password() function to  hash it.
        #instead of using 'create' we use 'create_user' because it will hash password as it is enterd before it save of the table. 
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        # here another way of creating the user, use this only when you have required fileds
        ####### user.objects.create_user(**validated_data)
        return user
