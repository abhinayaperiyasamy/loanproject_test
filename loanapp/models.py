from django.db import models

# Create your models here.
from django.db import models

class Customer(models.Model):
    account_number = models.CharField(max_length=20, unique=True)
    issue_date = models.DateField()
    interest_rate = models.FloatField()
    tenure = models.IntegerField()
    emi_due = models.FloatField()

    def __str__(self):
        return self.account_number


class Payment(models.Model):
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)
    payment_date = models.DateTimeField(auto_now_add=True)
    payment_amount = models.FloatField()
    status = models.CharField(max_length=20, default="Success")

    def __str__(self):
        return self.customer.account_number