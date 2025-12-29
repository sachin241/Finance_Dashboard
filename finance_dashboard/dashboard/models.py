from django.db import models

# Create your models here.
class Finance(models.Model):
    month = models.CharField(max_length=20)
    income = models.DecimalField(max_digits=10, decimal_places=2)
    expenses = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.month}: Income={self.income}, Expenses={self.expenses}"
    
class CategorySpending(models.Model):
    category = models.CharField(max_length=50)
    amount = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.category}: Amount={self.amount}"
    
class ExpenseBreakdown(models.Model):
    category = models.CharField(max_length=50)
    amount = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.category}: Amount={self.amount}"

class Savings(models.Model):
    label = models.CharField(max_length=50)
    value = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.label}: Value={self.value}"
    
class MonthlySpending(models.Model):
    month = models.CharField(max_length=20)
    income = models.DecimalField(max_digits=10, decimal_places=2)
    expenses = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.month}: Income={self.income}, Expenses={self.expenses}"
    
class SavingsGrowth(models.Model):
    value = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Value={self.value}"
    