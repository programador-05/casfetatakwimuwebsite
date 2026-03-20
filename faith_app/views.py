from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

def community_data(request):
    # Your existing code
    data = {
        "services": {
            "Sunday Service": {"time": "10:00 AM"},
            "Wednesday Prayer": {"time": "7:00 PM"},
            "Friday Devotional": {"time": "6:30 PM"}
        },
        "upcoming_events": [
            "Community Retreat",
            "Charity Drive"
        ]
    }
    return JsonResponse(data)

@csrf_exempt
def contact_form(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        print("New Message:", data)
        return JsonResponse({"status": "success"})
    return JsonResponse({"status": "error"}, status=400)