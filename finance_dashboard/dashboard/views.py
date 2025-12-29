from django.shortcuts import render
from django.http import JsonResponse
from .models import Finance, CategorySpending, ExpenseBreakdown, Savings, MonthlySpending, SavingsGrowth

# Create your views here.
def chart_data(request):
    return JsonResponse({
        "financeData": {
            "months": [f.month for f in Finance.objects.all()],
            "income": [float(f.income) for f in Finance.objects.all()],    # changed
            "expenses": [float(f.expenses) for f in Finance.objects.all()],
        },
        "categoryData": {
            "categories": [f.category for f in CategorySpending.objects.all()],
            "amounts": [float(f.amount) for f in CategorySpending.objects.all()],
        },
        "expenseBreakdown": [                                     # changed shape
            {"category": f.category, "value": float(f.amount)}
            for f in ExpenseBreakdown.objects.all()
        ],
        "savingsData": {
            "labels": [f.label for f in Savings.objects.all()],
            "values": [float(f.value) for f in Savings.objects.all()],
        },
        "monthlySpending": [                                      # changed
            {"month": f.month, "income": float(f.income), "expenses": float(f.expenses)}
            for f in MonthlySpending.objects.all()
        ],
        "savingsGrowth": [float(f.value) for f in SavingsGrowth.objects.all()],  # changed
    })

def dashboard_view(request):
    return render(request, "index.html")