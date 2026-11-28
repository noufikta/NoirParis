from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, CategoryViewSet

router = DefaultRouter()

router.register(
    "categories",
    CategoryViewSet,
    basename="categories"
)

router.register(
    "products",
    ProductViewSet,
    basename="products"
)

urlpatterns = router.urls