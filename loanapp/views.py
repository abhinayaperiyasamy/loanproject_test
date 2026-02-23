from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Customer, Payment
from .serializers import CustomerSerializer, PaymentSerializer


# GET /customers
@api_view(['GET'])
def get_customers(request):
    customers = Customer.objects.all()
    serializer = CustomerSerializer(customers, many=True)
    return Response(serializer.data)


# POST /payments
@api_view(['POST'])
def make_payment(request):
    account_number = request.data.get('account_number')
    amount = request.data.get('payment_amount')

    try:
        customer = Customer.objects.get(account_number=account_number)
    except Customer.DoesNotExist:
        return Response({"error": "Customer not found"})

    payment = Payment.objects.create(
        customer=customer,
        payment_amount=amount,
        status="Success"
    )

    return Response({"message": "Payment Successful"})


# GET /payments/<account_number>
@api_view(['GET'])
def payment_history(request, account_number):
    try:
        customer = Customer.objects.get(account_number=account_number)
    except Customer.DoesNotExist:
        return Response({"error": "Customer not found"})

    payments = Payment.objects.filter(customer=customer)
    serializer = PaymentSerializer(payments, many=True)
    return Response(serializer.data)