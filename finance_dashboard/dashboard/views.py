from django.shortcuts import render
from django.http import JsonResponse
from .models import Finance, CategorySpending, ExpenseBreakdown, Savings, MonthlySpending, SavingsGrowth

# Create your views here.
def chart_data(request):
    return JsonResponse({
        "financeData": {
            "months": [f.month for f in Finance.objects.all()],
            "incomes": [float(f.income) for f in Finance.objects.all()],
            "expenses": [float(f.expenses) for f in Finance.objects.all()],
        },
        "categoryData": {
            "categories": [f.category for f in CategorySpending.objects.all()],
            "amounts": [float(f.amount) for f in CategorySpending.objects.all()],
        },
        "expenseBreakdown": {
            "categories": [f.category for f in ExpenseBreakdown.objects.all()],
            "amounts": [float(f.amount) for f in ExpenseBreakdown.objects.all()],
        },
        "savingsData": {
            "labels": [f.label for f in Savings.objects.all()],
            "values": [float(f.value) for f in Savings.objects.all()],
        },
        "monthlySpending": {
            "months": [f.month for f in MonthlySpending.objects.all()],
            "incomes": [float(f.income) for f in MonthlySpending.objects.all()],
            "expenses": [float(f.expenses) for f in MonthlySpending.objects.all()],
        },

        "savingsGrowth": {
            "values": [float(f.value) for f in SavingsGrowth.objects.all()],
        },
    })


def dashboard_view(request):
    return render(request, "index.html")