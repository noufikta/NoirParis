
from django.urls import path

from .views import (
    OrderCreateView,
    MyOrdersView,
    OrderDetailView,
)

urlpatterns = [
    path("create/", OrderCreateView.as_view(), name="order-create"),
    path("my-orders/", MyOrdersView.as_view(), name="my-orders"),
    path("<int:order_id>/", OrderDetailView.as_view(), name="order-detail"),
]
