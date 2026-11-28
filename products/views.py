from django.shortcuts import render

# Create your views here.
from rest_framework import viewsets, permissions
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import Category, Product
from .serializers import (
    CategorySerializer,
    ProductSerializer,
)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class = CategorySerializer

    permission_classes = [permissions.AllowAny]

    lookup_field = "slug"

    def get_queryset(self):
        return Category.objects.filter(
            is_active=True
        )


class ProductViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class = ProductSerializer

    permission_classes = [permissions.AllowAny]

    lookup_field = "slug"

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = [
        "category__slug",
        "is_featured",
    ]

    search_fields = [
        "name",
        "description",
        "category__name",
    ]

    ordering_fields = [
        "price",
        "created_at",
        "name",
    ]

    ordering = ["-created_at"]

    def get_queryset(self):

        return Product.objects.filter(
            is_active=True,
            category__is_active=True,
        ).prefetch_related(
            "images",
            "variants",
        ).select_related(
            "category"
        )