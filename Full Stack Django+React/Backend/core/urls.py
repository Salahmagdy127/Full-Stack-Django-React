from django.contrib import admin
from django.urls import path
from django.conf import settings 
from django.conf.urls.static import static 
from base import views # أتأكد إن base هو اسم الـ app بتاعك

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # مسارات الـ API اللي عملناها
    path('api/products/', views.getProducts),
    path('api/products/<int:pk>/', views.getProduct),
    path('api/login/', views.login_user), # مسار تسجيل الدخول الجديد
    path('api/orders/add/', views.addOrderItems),
    path('api/orders/', views.getOrders), # مسار جلب الأوردرات    
    path('api/orders/<int:pk>/deliver/', views.markOrderDelivered),
    path('api/products/add/', views.addProduct),   # لإضافة منتج جديد
    path('api/products/delete/<int:pk>/', views.deleteProduct), # لمسح منتج
    # path('api/products/delete/<int:pk>/', views.deleteProduct),1
] 

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)