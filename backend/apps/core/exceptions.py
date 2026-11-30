from rest_framework.views import exception_handler


def api_exception_handler(exc, context):
    """Return a consistent error envelope for every API error."""
    response = exception_handler(exc, context)
    if response is None:
        return None
    detail = response.data
    if isinstance(detail, dict) and "detail" in detail:
        message = detail["detail"]
        errors = None
    elif isinstance(detail, dict):
        message = "Validation failed."
        errors = detail
    else:
        message = "Request failed."
        errors = detail
    response.data = {
        "error": {
            "status": response.status_code,
            "message": message,
            "details": errors,
        }
    }
    return response
