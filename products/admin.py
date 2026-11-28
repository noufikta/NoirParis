
# Register your models here.
from django.contrib import admin
from .models import (
    Category,
    Product,
    ProductImage,
    ProductVariant,
)


class ProductImageInline(admin.TabularInline):

    model = ProductImage
    extra = 1


class ProductVariantInline(admin.TabularInline):

    model = ProductVariant
    extra = 1


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "slug",
        "is_active",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    search_fields = ("name",)

    list_filter = ("is_active",)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "category",
        "price",
        "sale_price",
        "is_featured",
        "is_active",
        "created_at",
    )

    list_filter = (
        "category",
        "is_featured",
        "is_active",
    )

    search_fields = (
        "name",
        "description",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    inlines = [
        ProductImageInline,
        ProductVariantInline,
    ]

    readonly_fields = (
        "created_at",
        "updated_at",
    )