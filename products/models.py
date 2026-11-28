from django.db import models

# Create your models here.
from django.db import models
from django.utils.text import slugify


class Category(models.Model):

    name = models.CharField(max_length=100, unique=True)

    slug = models.SlugField(
        max_length=120,
        unique=True,
        blank=True
    )

    description = models.TextField(blank=True)

    image = models.ImageField(
        upload_to="categories/",
        blank=True,
        null=True
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["name"]


class Product(models.Model):

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="products"
    )

    name = models.CharField(max_length=200)

    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True
    )

    description = models.TextField()

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    sale_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True
    )

    is_featured = models.BooleanField(default=False)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):

        if not self.slug:
            base_slug = slugify(self.name)
            self.slug = base_slug

            counter = 1

            while Product.objects.filter(
                slug=self.slug
            ).exclude(pk=self.pk).exists():

                self.slug = f"{base_slug}-{counter}"
                counter += 1

        super().save(*args, **kwargs)

    @property
    def effective_price(self):
        return self.sale_price if self.sale_price is not None else self.price

    @property
    def discount_percentage(self):
        if self.sale_price is not None and self.price > 0:
            if self.sale_price < self.price:
                return round(
                    ((self.price - self.sale_price) / self.price) * 100
                )

        return 0

    @property
    def total_stock(self):
        return sum(
            variant.stock
            for variant in self.variants.all()
        )

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["-created_at"]


class ProductImage(models.Model):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.ImageField(
        upload_to="products/"
    )

    alt_text = models.CharField(
        max_length=200,
        blank=True
    )

    is_primary = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Image - {self.product.name}"


class ProductVariant(models.Model):

    SIZE_CHOICES = [
        ("S", "Small"),
        ("M", "Medium"),
        ("L", "Large"),
        ("XL", "Extra Large"),
        ("XXL", "Double Extra Large"),
        ("28", "28"),
        ("30", "30"),
        ("32", "32"),
        ("34", "34"),
        ("36", "36"),
        ("38", "38"),
        ("40", "40"),
        ("FREE", "Free Size"),
    ]

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="variants"
    )

    sku = models.CharField(
        max_length=50,
        unique=True
    )

    size = models.CharField(
        max_length=10,
        choices=SIZE_CHOICES
    )

    color = models.CharField(max_length=50)

    color_code = models.CharField(
        max_length=7,
        blank=True
    )

    stock = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.product.name} - {self.color} - {self.size}"

    class Meta:
        ordering = ["product", "color", "size"]
        constraints = [
            models.UniqueConstraint(
                fields=["product", "size", "color"],
                name="unique_product_size_color"
            )
        ]