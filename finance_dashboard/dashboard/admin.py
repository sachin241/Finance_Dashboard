from django.contrib import admin

# Register your models here.
from .models import Finance, CategorySpending, ExpenseBreakdown, Savings, MonthlySpending, SavingsGrowth

admin.site.register(Finance)
admin.site.register(CategorySpending)
admin.site.register(ExpenseBreakdown)
admin.site.register(Savings)
admin.site.register(MonthlySpending)
admin.site.register(SavingsGrowth)
