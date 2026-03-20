from django.contrib import admin
from django.urls import path
from faith_app import views  # Import ALL views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('community_data/', views.community_data, name='community_data'),
    path('contact/', views.contact_form, name='contact_form'),
]