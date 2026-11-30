from rest_framework import serializers

from .models import Inquiry


class InquiryCreateSerializer(serializers.ModelSerializer):
    # Honeypot: real users never fill this hidden field.
    website = serializers.CharField(
        required=False, allow_blank=True, write_only=True, max_length=0
    )

    class Meta:
        model = Inquiry
        fields = ["name", "email", "subject", "message", "inquiry_type", "website"]
        extra_kwargs = {
            "name": {"min_length": 2, "max_length": 120},
            "subject": {"min_length": 3, "max_length": 200},
            "message": {"min_length": 10, "max_length": 5000},
        }

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Bot submission detected.")
        return value

    def validate_message(self, value):
        if value.count("http://") + value.count("https://") > 5:
            raise serializers.ValidationError("Message contains too many links.")
        return value
