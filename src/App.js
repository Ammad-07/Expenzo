import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Trash2,
  Calendar,
  CreditCard,
  AlertCircle,
  Download,
  PiggyBank,
  ShoppingBag,
  Home,
  Coffee,
  Car,
  Film,
} from "lucide-react";

const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      description: "Grocery Shopping",
      amount: 120,
      category: "Food",
      date: "2024-10-20",
      type: "expense",
    },
    {
      id: 2,
      description: "Salary",
      amount: 3500,
      category: "Income",
      date: "2024-10-01",
      type: "income",
    },
    {
      id: 3,
      description: "Netflix Subscription",
      amount: 15,
      category: "Entertainment",
      date: "2024-10-15",
      type: "expense",
    },
    {
      id: 4,
      description: "Gas",
      amount: 60,
      category: "Transportation",
      date: "2024-10-18",
      type: "expense",
    },
    {
      id: 5,
      description: "Rent",
      amount: 1200,
      category: "Housing",
      date: "2024-10-05",
      type: "expense",
    },
    {
      id: 6,
      description: "Coffee Shop",
      amount: 25,
      category: "Food",
      date: "2024-10-19",
      type: "expense",
    },
    {
      id: 7,
      description: "Freelance Project",
      amount: 500,
      category: "Income",
      date: "2024-10-12",
      type: "income",
    },
    {
      id: 8,
      description: "Utilities",
      amount: 150,
      category: "Housing",
      date: "2024-10-10",
      type: "expense",
    },
  ]);

  const [budgets, setBudgets] = useState({
    Food: 500,
    Entertainment: 200,
    Transportation: 300,
    Housing: 1500,
    Shopping: 400,
    Healthcare: 300,
  });

  const [newTransaction, setNewTransaction] = useState({
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    type: "expense",
  });

  const [filterCategory, setFilterCategory] = useState("All");
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  const categories = [
    "Food",
    "Entertainment",
    "Transportation",
    "Housing",
    "Shopping",
    "Healthcare",
    "Income",
  ];

  const categoryIcons = {
    Food: <Coffee size={20} />,
    Entertainment: <Film size={20} />,
    Transportation: <Car size={20} />,
    Housing: <Home size={20} />,
    Shopping: <ShoppingBag size={20} />,
    Healthcare: <PiggyBank size={20} />,
    Income: <DollarSign size={20} />,
  };

  const COLORS = {
    Food: "#ef4444",
    Entertainment: "#8b5cf6",
    Transportation: "#06b6d4",
    Housing: "#f59e0b",
    Shopping: "#ec4899",
    Healthcare: "#10b981",
    Income: "#3b82f6",
  };

  // Add new transaction
  const addTransaction = () => {
    if (newTransaction.description && newTransaction.amount) {
      const transaction = {
        id: Date.now(),
        ...newTransaction,
        amount: parseFloat(newTransaction.amount),
      };
      setExpenses([transaction, ...expenses]);
      setNewTransaction({
        description: "",
        amount: "",
        category: "Food",
        date: new Date().toISOString().split("T")[0],
        type: "expense",
      });
    }
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // Calculate totals
  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);
  const totalExpenses = expenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + e.amount, 0);
  const balance = totalIncome - totalExpenses;

  // Category spending
  const categorySpending = categories
    .filter((cat) => cat !== "Income")
    .map((cat) => {
      const spent = expenses
        .filter((e) => e.category === cat && e.type === "expense")
        .reduce((sum, e) => sum + e.amount, 0);
      const budget = budgets[cat] || 0;
      return {
        name: cat,
        spent: spent,
        budget: budget,
        remaining: budget - spent,
        percentage: budget > 0 ? ((spent / budget) * 100).toFixed(1) : 0,
      };
    })
    .filter((cat) => cat.spent > 0 || cat.budget > 0);

  // Pie chart data
  const pieData = categorySpending.map((cat) => ({
    name: cat.name,
    value: cat.spent,
  }));

  // Monthly trend (last 6 months)
  const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    const monthStr = date.toLocaleDateString("en-US", { month: "short" });

    const monthExpenses = expenses
      .filter((e) => {
        const expDate = new Date(e.date);
        return (
          expDate.getMonth() === date.getMonth() &&
          expDate.getFullYear() === date.getFullYear() &&
          e.type === "expense"
        );
      })
      .reduce((sum, e) => sum + e.amount, 0);

    const monthIncome = expenses
      .filter((e) => {
        const expDate = new Date(e.date);
        return (
          expDate.getMonth() === date.getMonth() &&
          expDate.getFullYear() === date.getFullYear() &&
          e.type === "income"
        );
      })
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      month: monthStr,
      expenses: monthExpenses,
      income: monthIncome,
      savings: monthIncome - monthExpenses,
    };
  });

  // Filter expenses
  const filteredExpenses =
    filterCategory === "All"
      ? expenses
      : expenses.filter((e) => e.category === filterCategory);

  // Get overspending categories
  const overspendingCategories = categorySpending.filter(
    (cat) => cat.spent > cat.budget
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.95)",
            backdropFilter: "blur(10px)",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "2.5rem",
                  color: "#1f2937",
                  marginBottom: "0.5rem",
                  fontWeight: "700",
                }}
              >
                💰 Expense Tracker
              </h1>
              <p style={{ color: "#6b7280", fontSize: "1.1rem" }}>
                Smart budget management and financial insights
              </p>
            </div>
            <button
              onClick={() => setShowBudgetModal(!showBudgetModal)}
              style={{
                padding: "0.75rem 1.5rem",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <PiggyBank size={20} />
              {showBudgetModal ? "Hide Budgets" : "Manage Budgets"}
            </button>
          </div>
        </div>

        {/* Financial Overview Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <FinanceCard
            icon={<DollarSign size={32} />}
            label="Total Income"
            value={`$${totalIncome.toFixed(2)}`}
            color="#10b981"
            trend="income"
          />
          <FinanceCard
            icon={<CreditCard size={32} />}
            label="Total Expenses"
            value={`$${totalExpenses.toFixed(2)}`}
            color="#ef4444"
            trend="expense"
          />
          <FinanceCard
            icon={
              balance >= 0 ? (
                <TrendingUp size={32} />
              ) : (
                <TrendingDown size={32} />
              )
            }
            label="Balance"
            value={`$${balance.toFixed(2)}`}
            color={balance >= 0 ? "#10b981" : "#ef4444"}
            trend={balance >= 0 ? "positive" : "negative"}
          />
          <FinanceCard
            icon={<PiggyBank size={32} />}
            label="Savings Rate"
            value={`${
              totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0
            }%`}
            color="#8b5cf6"
            trend="savings"
          />
        </div>

        {/* Alerts */}
        {overspendingCategories.length > 0 && (
          <div
            style={{
              background: "#fef2f2",
              border: "2px solid #ef4444",
              borderRadius: "15px",
              padding: "1.5rem",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <AlertCircle size={24} color="#ef4444" />
            <div>
              <div
                style={{
                  fontWeight: "600",
                  color: "#991b1b",
                  marginBottom: "0.5rem",
                }}
              >
                Budget Alert!
              </div>
              <div style={{ color: "#7f1d1d", fontSize: "0.95rem" }}>
                You're over budget in:{" "}
                {overspendingCategories.map((cat) => cat.name).join(", ")}
              </div>
            </div>
          </div>
        )}

        {/* Budget Management Modal */}
        {showBudgetModal && (
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "2rem",
              marginBottom: "2rem",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h2
              style={{
                fontSize: "1.5rem",
                marginBottom: "1.5rem",
                color: "#1f2937",
              }}
            >
              Set Monthly Budgets
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1rem",
              }}
            >
              {Object.keys(budgets).map((category) => (
                <div
                  key={category}
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                >
                  <div
                    style={{
                      background: `${COLORS[category]}20`,
                      color: COLORS[category],
                      padding: "0.75rem",
                      borderRadius: "10px",
                      display: "flex",
                    }}
                  >
                    {categoryIcons[category]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <label
                      style={{
                        fontSize: "0.875rem",
                        color: "#6b7280",
                        display: "block",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {category}
                    </label>
                    <input
                      type="number"
                      value={budgets[category]}
                      onChange={(e) =>
                        setBudgets({
                          ...budgets,
                          [category]: parseFloat(e.target.value) || 0,
                        })
                      }
                      style={{
                        width: "100%",
                        padding: "0.5rem",
                        borderRadius: "8px",
                        border: "2px solid #e5e7eb",
                        fontSize: "1rem",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Transaction Form */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "1.5rem",
              marginBottom: "1.5rem",
              color: "#1f2937",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <Plus size={24} /> Add Transaction
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <input
              type="text"
              placeholder="Description..."
              value={newTransaction.description}
              onChange={(e) =>
                setNewTransaction({
                  ...newTransaction,
                  description: e.target.value,
                })
              }
              style={{
                padding: "0.75rem",
                borderRadius: "10px",
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
              }}
            />
            <input
              type="number"
              placeholder="Amount"
              value={newTransaction.amount}
              onChange={(e) =>
                setNewTransaction({ ...newTransaction, amount: e.target.value })
              }
              style={{
                padding: "0.75rem",
                borderRadius: "10px",
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
              }}
            />
            <select
              value={newTransaction.category}
              onChange={(e) =>
                setNewTransaction({
                  ...newTransaction,
                  category: e.target.value,
                })
              }
              style={{
                padding: "0.75rem",
                borderRadius: "10px",
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
              }}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              value={newTransaction.type}
              onChange={(e) =>
                setNewTransaction({ ...newTransaction, type: e.target.value })
              }
              style={{
                padding: "0.75rem",
                borderRadius: "10px",
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
              }}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input
              type="date"
              value={newTransaction.date}
              onChange={(e) =>
                setNewTransaction({ ...newTransaction, date: e.target.value })
              }
              style={{
                padding: "0.75rem",
                borderRadius: "10px",
                border: "2px solid #e5e7eb",
                fontSize: "1rem",
              }}
            />
          </div>
          <button
            onClick={addTransaction}
            style={{
              padding: "0.75rem 2rem",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              width: "100%",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Add Transaction
          </button>
        </div>

        {/* Charts Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          {/* Spending by Category */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "2rem",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                marginBottom: "1rem",
                color: "#1f2937",
              }}
            >
              Spending by Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: $${value.toFixed(0)}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Budget vs Spending */}
          <div
            style={{
              background: "white",
              borderRadius: "20px",
              padding: "2rem",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3
              style={{
                fontSize: "1.25rem",
                marginBottom: "1rem",
                color: "#1f2937",
              }}
            >
              Budget vs Actual Spending
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categorySpending}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" style={{ fontSize: "0.75rem" }} />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
                <Bar
                  dataKey="budget"
                  fill="#94a3b8"
                  name="Budget"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="spent"
                  fill="#8b5cf6"
                  name="Spent"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3
            style={{
              fontSize: "1.25rem",
              marginBottom: "1rem",
              color: "#1f2937",
            }}
          >
            6-Month Financial Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `$${value}`} />
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#10b981"
                strokeWidth={3}
                name="Income"
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#ef4444"
                strokeWidth={3}
                name="Expenses"
              />
              <Line
                type="monotone"
                dataKey="savings"
                stroke="#8b5cf6"
                strokeWidth={3}
                name="Savings"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Budget Progress Bars */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "2rem",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3
            style={{
              fontSize: "1.25rem",
              marginBottom: "1.5rem",
              color: "#1f2937",
            }}
          >
            Budget Progress
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            {categorySpending.map((cat) => (
              <BudgetProgressBar
                key={cat.name}
                category={cat}
                color={COLORS[cat.name]}
                icon={categoryIcons[cat.name]}
              />
            ))}
          </div>
        </div>

        {/* Transactions List */}
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "2rem",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <h3 style={{ fontSize: "1.25rem", color: "#1f2937" }}>
              Recent Transactions
            </h3>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "2px solid #e5e7eb",
                fontSize: "0.875rem",
              }}
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              maxHeight: "500px",
              overflowY: "auto",
            }}
          >
            {filteredExpenses.map((expense) => (
              <TransactionCard
                key={expense.id}
                transaction={expense}
                onDelete={deleteTransaction}
                color={COLORS[expense.category]}
                icon={categoryIcons[expense.category]}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const FinanceCard = ({ icon, label, value, color, trend }) => (
  <div
    style={{
      background: "white",
      borderRadius: "15px",
      padding: "1.5rem",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.3s",
      cursor: "pointer",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <div
        style={{
          background: `${color}20`,
          color: color,
          padding: "0.75rem",
          borderRadius: "12px",
          display: "flex",
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontSize: "0.875rem",
            color: "#6b7280",
            marginBottom: "0.25rem",
          }}
        >
          {label}
        </div>
        <div
          style={{ fontSize: "1.75rem", fontWeight: "700", color: "#1f2937" }}
        >
          {value}
        </div>
      </div>
    </div>
  </div>
);

const BudgetProgressBar = ({ category, color, icon }) => {
  const percentage = Math.min(parseFloat(category.percentage), 100);
  const isOverBudget = category.spent > category.budget;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "0.5rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{ color: color, display: "flex" }}>{icon}</div>
          <span style={{ fontWeight: "600", color: "#1f2937" }}>
            {category.name}
          </span>
        </div>
        <span style={{ fontSize: "0.875rem", color: "#6b7280" }}>
          ${category.spent.toFixed(0)} / ${category.budget.toFixed(0)}
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#e5e7eb",
          borderRadius: "10px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: isOverBudget ? "#ef4444" : color,
            borderRadius: "10px",
            transition: "width 0.3s",
          }}
        />
      </div>
      <div
        style={{
          fontSize: "0.75rem",
          color: isOverBudget ? "#ef4444" : "#10b981",
          marginTop: "0.25rem",
          fontWeight: "600",
        }}
      >
        {isOverBudget
          ? `Over by $${(category.spent - category.budget).toFixed(0)}`
          : `$${category.remaining.toFixed(0)} remaining`}
      </div>
    </div>
  );
};

const TransactionCard = ({ transaction, onDelete, color, icon }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem",
      background: "#f9fafb",
      borderLeft: `4px solid ${color}`,
      borderRadius: "10px",
      transition: "all 0.2s",
    }}
  >
    <div
      style={{ display: "flex", alignItems: "center", gap: "1rem", flex: 1 }}
    >
      <div
        style={{
          background: `${color}20`,
          color: color,
          padding: "0.75rem",
          borderRadius: "10px",
          display: "flex",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            fontWeight: "600",
            color: "#1f2937",
            marginBottom: "0.25rem",
          }}
        >
          {transaction.description}
        </div>
        <div
          style={{
            fontSize: "0.875rem",
            color: "#6b7280",
            display: "flex",
            gap: "1rem",
          }}
        >
          <span>{transaction.category}</span>
          <span
            style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
          >
            <Calendar size={14} />
            {new Date(transaction.date).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
      <div
        style={{
          fontSize: "1.25rem",
          fontWeight: "700",
          color: transaction.type === "income" ? "#10b981" : "#ef4444",
        }}
      >
        {transaction.type === "income" ? "+" : "-"}$
        {transaction.amount.toFixed(2)}
      </div>
      <button
        onClick={() => onDelete(transaction.id)}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#ef4444",
          display: "flex",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <Trash2 size={18} />
      </button>
    </div>
  </div>
);

export default ExpenseTracker;
