from rest_framework.decorators import api_view, parser_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.views.decorators.csrf import csrf_exempt
from .models import Product, Order
from .serializers import ProductSerializer, OrderSerializer

# 1. جلب المنتجات (لليوزر في صفحة Shop)
@api_view(['GET'])
def getProducts(request):
    products = Product.objects.all().order_by('-id')
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def getProduct(request, pk):
    try:
        product = Product.objects.get(id=pk)
        serializer = ProductSerializer(product, many=False)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)

# 2. تسجيل الدخول (للأدمن)
@csrf_exempt
@api_view(['POST'])
def login_user(request):
    data = request.data
    email = data.get('email')
    password = data.get('password')
    try:
        user_obj = User.objects.get(email=email)
        user = authenticate(username=user_obj.username, password=password)
        if user is not None:
            return Response({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'is_staff': user.is_staff, 
                'name': user.first_name if user.first_name else user.username
            }, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Password is incorrect'}, status=status.HTTP_400_BAD_REQUEST)
    except User.DoesNotExist:
        return Response({'error': 'Email not found'}, status=status.HTTP_400_BAD_REQUEST)

# 3. إضافة أوردر جديد (من صفحة Checkout)
@csrf_exempt # ضروري جداً عشان الـ POST يشتغل من غير مشاكل CSRF
@api_view(['POST'])
def addOrderItems(request):
    data = request.data
    try:
        order = Order.objects.create(
            user=None,
            full_name=data['full_name'],
            address=data['address'],
            phone=data['phone'],
            payment_method=data['payment_method'],
            total_price=data['total_price'],
        )
        return Response({'message': 'Order created successfully'}, status=status.HTTP_201_CREATED)
    except Exception as e:
        print(f"Order Error: {e}") # عشان يظهرلك في الـ Terminal لو فيه حقل ناقص
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

# 4. جلب الأوردرات (للأدمن في الـ Dashboard)
@api_view(['GET'])
def getOrders(request):
    orders = Order.objects.all().order_by('-id')
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
def markOrderDelivered(request, pk):
    try:
        order = Order.objects.get(id=pk)
        order.is_delivered = True
        order.save()
        return Response({'message': 'Order marked as delivered'})
    except Order.DoesNotExist:
        return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

# 5. إضافة منتج جديد (للأدمن مع الصور والـ Category)
@csrf_exempt
@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def addProduct(request):
    serializer = ProductSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    print(serializer.errors) # هيطبعلك لو فيه مشكلة في الصورة أو البيانات في الـ Terminal
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# 6. مسح منتج (للأدمن)
@api_view(['DELETE'])
def deleteProduct(request, pk):
    try:
        product = Product.objects.get(id=pk)
        product.delete()
        return Response({'message': 'Product Deleted Successfully'}, status=status.HTTP_200_OK)
    except Product.DoesNotExist:
        return Response({'error': 'Product not found'}, status=status.HTTP_404_NOT_FOUND)