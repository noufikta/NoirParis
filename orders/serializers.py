
from rest_framework import serializers

from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product",
            "variant",
            "product_name",
            "sku",
            "size",
            "color",
            "unit_price",
            "quantity",
            "line_total",
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "status",
            "payment_status",
            "payment_method",
            "subtotal",
            "shipping_fee",
            "discount_amount",
            "total_amount",
            "recipient_name",
            "phone",
            "address_line_1",
            "address_line_2",
            "city",
            "state",
            "postal_code",
            "country",
            "items",
            "created_at",
            "updated_at",
        ]


class OrderCreateSerializer(serializers.Serializer):

    recipient_name = serializers.CharField(max_length=150)
    phone = serializers.CharField(max_length=15)
    address_line_1 = serializers.CharField(max_length=255)
    address_line_2 = serializers.CharField(
        max_length=255,
        required=False,
        allow_blank=True
    )
    city = serializers.CharField(max_length=100)
    state = serializers.CharField(max_length=100)
    postal_code = serializers.CharField(max_length=10)
    country = serializers.CharField(
        max_length=100,
        default="India"
    )

    items = serializers.ListField(
        child=serializers.DictField(),
        allow_empty=False
    )

    def validate_country(self, value):
        if value.strip().lower() != "india":
            raise serializers.ValidationError(
                "Currently, we only deliver within India."
            )
        return "India"

    def validate_items(self, items):
        if len(items) > 50:
            raise serializers.ValidationError(
                "You can order a maximum of 50 different items."
            )

        for item in items:
            if "variant" not in item or "quantity" not in item:
                raise serializers.ValidationError(
                    "Each item must contain variant and quantity."
                )

            try:
                variant_id = int(item["variant"])
                quantity = int(item["quantity"])
            except (TypeError, ValueError):
                raise serializers.ValidationError(
                    "Variant and quantity must be valid integers."
                )

            if variant_id <= 0 or quantity <= 0:
                raise serializers.ValidationError(
                    "Variant and quantity must be greater than zero."
                )

            if quantity > 20:
                raise serializers.ValidationError(
                    "Maximum quantity per variant is 20."
                )

            item["variant"] = variant_id
            item["quantity"] = quantity

        variant_ids = [item["variant"] for item in items]

        if len(variant_ids) != len(set(variant_ids)):
            raise serializers.ValidationError(
                "Duplicate product variants are not allowed."
            )

        return items
