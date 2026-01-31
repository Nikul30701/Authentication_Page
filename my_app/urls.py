from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import UserViewsSet

router = DefaultRouter()
router.register("users", UserViewsSet, basename="user")

urlpatterns = [
    path("", include(router.urls)),
]
