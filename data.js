const financeData = {
  income: [2500, 3000, 3200, 3500, 3300, 3600],
  expenses: [1800, 2000, 2200, 2500, 2400, 2600],
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
};

const categoryData = {
  categories: ["Food", "Travel", "Bills", "Shopping", "Entertainment"],
  amounts: [900, 600, 700, 1100, 500]
};

const expenseBreakdown = [
  { category: "Food", value: 900 },
  { category: "Travel", value: 600 },
  { category: "Bills", value: 700 },
  { category: "Shopping", value: 1100 },
  { category: "Entertainment", value: 500 }
];

const savingsData = {
  labels: ["Expenses", "Savings", "Investments"],
  values: [2600, 1500, 800]
};

const monthlySpending = [
  { month: "Feb", income: 3000, expenses: 2000 },
  { month: "Mar", income: 3200, expenses: 2200 },
  { month: "Apr", income: 3500, expenses: 2500 }
];

const savingsGrowth = [1000, 1500, 2200, 3000, 4000, 5000];
export {
  financeData,
  categoryData,
  expenseBreakdown,
  savingsData,
  monthlySpending,
  savingsGrowth
};