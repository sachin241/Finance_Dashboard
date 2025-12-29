async function loadData() {
  let res = await fetch("/api/chart-data/");
  let data = await res.json();

  const financeData = data.financeData;
  const categoryData = data.categoryData;
  const expenseBreakdown = data.expenseBreakdown;
  const savingsData = data.savingsData;
  const monthlySpending = data.monthlySpending;
  const savingsGrowth = data.savingsGrowth;

  initCharts(financeData, categoryData, expenseBreakdown, savingsData, monthlySpending, savingsGrowth);
}

loadData();


function initCharts(financeData, categoryData, expenseBreakdown, savingsData, monthlySpending, savingsGrowth) {
const ctxLine = document.getElementById('lineChart').getContext('2d');
const lineChart = new Chart(ctxLine, {
  type: 'line',
  data: {
    labels: financeData.months,
    datasets: [
      {
        label: 'Income',
        data: financeData.income,
        borderColor: 'blue',
        fill: false
      },
      {
        label: 'Expenses',
        data: financeData.expenses,
        borderColor: 'red',
        fill: false
      }
    ]
  }
});

const ctxBar = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(ctxBar, {
  type: 'bar',
  data: {
    labels: categoryData.categories,
    datasets: [{
      label: 'Spending',
      data: categoryData.amounts,
      backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF']
    }]
  }
});

const ctxPie = document.getElementById('pieChart').getContext('2d');
const pieChart = new Chart(ctxPie, {
  type: 'pie',
  data: {
    labels: expenseBreakdown.map(e => e.category),
    datasets: [{
      data: expenseBreakdown.map(e => e.value),
      backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF']
    }]
  }
});

const ctxStacked = document.getElementById('stackedBarChart').getContext('2d');
const stackedBarChart = new Chart(ctxStacked, {
  type: 'bar',
  data: {
    labels: monthlySpending.map(m => m.month),
    datasets: [
      {
        label: 'Income',
        data: monthlySpending.map(m => m.income),
        backgroundColor: 'blue'
      },
      {
        label: 'Expenses',
        data: monthlySpending.map(m => m.expenses),
        backgroundColor: 'red'
      }
    ]
  },
  options: {
    scales: {
      x: { stacked: true },
      y: { stacked: true }
    }
  }
});

const ctxDonut = document.getElementById('donutChart').getContext('2d');
const donutChart = new Chart(ctxDonut, {
  type: 'doughnut',
  data: {
    labels: savingsData.labels,
    datasets: [{
      data: savingsData.values,
      backgroundColor: ['red', 'blue', 'teal']
    }]
  }
});

const ctxArea = document.getElementById('areaChart').getContext('2d');
const areaChart = new Chart(ctxArea, {
  type: 'line',
  data: {
    labels: financeData.months,
    datasets: [{
      label: 'Savings Growth',
      data: savingsGrowth,
      fill: true,
      backgroundColor: 'rgba(0, 200, 0, 0.2)',
      borderColor: 'green'
    }]
  }
});

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

document.getElementById('expenseForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const category = document.getElementById('category').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const description = document.getElementById('description').value;

  const newExpense = { category, amount, date, description };
  expenses.push(newExpense);

  localStorage.setItem('expenses', JSON.stringify(expenses));

  updateCharts();
  e.target.reset();
});

function updateCharts() {
  const categories = {};
  expenses.forEach(exp => {
    categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
  });

  barChart.data.labels = Object.keys(categories);
  barChart.data.datasets[0].data = Object.values(categories);
  barChart.update();

  pieChart.data.labels = Object.keys(categories);
  pieChart.data.datasets[0].data = Object.values(categories);
  pieChart.update();

  lineChart.data.labels.push(expenses[expenses.length - 1].date || `Entry ${expenses.length}`);
  lineChart.data.datasets[1].data.push(expenses[expenses.length - 1].amount);
  lineChart.update();

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  donutChart.data.datasets[0].data[0] = totalExpenses;
  donutChart.update();
  let sum = 0;
  const cumulativeSavings = expenses.map(exp => {
    sum += exp.amount;
    return sum;
  });
  areaChart.data.labels = expenses.map(exp => exp.date || `Entry ${expenses.indexOf(exp)+1}`);
  areaChart.data.datasets[0].data = cumulativeSavings;
  areaChart.update();
}}

