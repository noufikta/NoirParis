from django.shortcuts import render

# Create your views here.

from decimal import Decimal

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from products.models import ProductVariant

from .models import Order, OrderItem
from .serializers import OrderCreateSerializer, OrderSerializer


class OrderCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        try:
            with transaction.atomic():

                order_items = []
                subtotal = Decimal("0.00")

                for item in data["items"]:

                    variant = get_object_or_404(
                        ProductVariant.objects.select_for_update().select_related(
                            "product"
                        ),
                        id=item["variant"],
                        is_active=True
                    )

                    product = variant.product
                    quantity = item["quantity"]

                    if not product.is_active:
                        return Response(
                            {"error": f"{product.name} is unavailable."},
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    if variant.stock < quantity:
                        return Response(
                            {
                                "error": (
                                    f"Insufficient stock for {product.name}, "
                                    f"size {variant.size}."
                                )
                            },
                            status=status.HTTP_400_BAD_REQUEST
                        )

                    unit_price = (
                        product.sale_price
                        if product.sale_price is not None
                        else product.price
                    )

                    line_total = unit_price * quantity
                    subtotal += line_total

                    order_items.append({
                        "variant": variant,
                        "product": product,
                        "quantity": quantity,
                        "unit_price": unit_price,
                        "line_total": line_total,
                    })

                shipping_fee = Decimal("0.00")
                discount_amount = Decimal("0.00")
                total_amount = subtotal + shipping_fee - discount_amount

                order = Order.objects.create(
                    user=request.user,
                    recipient_name=data["recipient_name"],
                    phone=data["phone"],
                    address_line_1=data["address_line_1"],
                    address_line_2=data.get("address_line_2", ""),
                    city=data["city"],
                    state=data["state"],
                    postal_code=data["postal_code"],
                    country=data["country"],
                    subtotal=subtotal,
                    shipping_fee=shipping_fee,
                    discount_amount=discount_amount,
                    total_amount=total_amount,
                )

                for item in order_items:
                    OrderItem.objects.create(
                        order=order,
                        product=item["product"],
                        variant=item["variant"],
                        product_name=item["product"].name,
                        sku=item["variant"].sku,
                        size=item["variant"].size,
                        color=item["variant"].color,
                        unit_price=item["unit_price"],
                        quantity=item["quantity"],
                        line_total=item["line_total"],
                    )

            return Response(
                {
                    "message": "Order created successfully.",
                    "order": OrderSerializer(order).data,
                },
                status=status.HTTP_201_CREATED
            )

        except ProductVariant.DoesNotExist:
            return Response(
                {"error": "One or more product variants are unavailable."},
                status=status.HTTP_400_BAD_REQUEST
            )


class MyOrdersView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        orders = Order.objects.filter(
            user=request.user
        ).prefetch_related("items")

        serializer = OrderSerializer(orders, many=True)

        return Response(serializer.data)


class OrderDetailView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):

        order = get_object_or_404(
            Order.objects.prefetch_related("items"),
            id=order_id,
            user=request.user
        )

        serializer = OrderSerializer(order)

        return Response(serializer.data)
