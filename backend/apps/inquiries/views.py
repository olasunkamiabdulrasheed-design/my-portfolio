from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from .serializers import InquiryCreateSerializer


class InquiryCreateView(APIView):
    """Public endpoint for contact form submissions only.

    Inquiries are stored and never exposed through a public read endpoint.
    """

    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "inquiry"

    def post(self, request):
        serializer = InquiryCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        inquiry = serializer.save()
        return Response(
            {
                "status": "ok",
                "message": "Thanks — your inquiry was received.",
                "id": inquiry.id,
            },
            status=status.HTTP_201_CREATED,
        )
