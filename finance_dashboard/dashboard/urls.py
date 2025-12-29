from django.urls import path
from .views import chart_data
from .views import dashboard_view

urlpatterns = [
    path('api/chart-data/', chart_data),
    path('', dashboard_view, name="dashboard"),

]
