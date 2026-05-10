from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import register_view, login_view, logout_view, me_view, BookViewSet, OrderViewSet

router = DefaultRouter()
router.register(r'books', BookViewSet, basename='books')
router.register(r'orders', OrderViewSet, basename='orders')

urlpatterns = [
    path('register/', register_view),
    path('login/', login_view),
    path('logout/', logout_view),
    path('me/', me_view),
    path('', include(router.urls)),
]