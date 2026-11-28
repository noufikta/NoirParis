
from rest_framework import serializers
from .models import (
    Category,
    Product,
    ProductImage,
    ProductVariant
)


class CategorySerializer(serializers.ModelSerializer):

    image = serializers.SerializerMethodField()

    def get_image(self, obj):
        if not obj.image:
            return None
        return obj.image.url

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "image",
        ]


class ProductImageSerializer(serializers.ModelSerializer):

    image = serializers.SerializerMethodField()

    def get_image(self, obj):
        if not obj.image:
            return None
        return obj.image.url

    class Meta:
        model = ProductImage
        fields = [
            "id",
            "image",
            "alt_text",
            "is_primary",
        ]


class ProductVariantSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductVariant
        fields = [
            "id",
            "sku",
            "size",
            "color",
            "color_code",
            "stock",
            "is_active",
        ]


class ProductSerializer(serializers.ModelSerializer):

    category = CategorySerializer(read_only=True)

    images = ProductImageSerializer(
        many=True,
        read_only=True
    )

    variants = ProductVariantSerializer(
        many=True,
        read_only=True
    )

    effective_price = serializers.ReadOnlyField()
    discount_percentage = serializers.ReadOnlyField()
    total_stock = serializers.ReadOnlyField()

    class Meta:
        model = Product
        fields = [
            "id",
            "category",
            "name",
            "slug",
            "description",
            "price",
            "sale_price",
            "effective_price",
            "discount_percentage",
            "is_featured",
            "images",
            "variants",
            "total_stock",
            "created_at",
        ]
