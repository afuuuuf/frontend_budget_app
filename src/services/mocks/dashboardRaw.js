import { API_MONEY_IN_CENTS } from "@/constants/app";
import { TRANSACTION_FLOW } from "@/enums/transactionFlow";

// Sample response in the shape GET /v1/dashboard returns (snake_case; see toDashboard in
// dashboardService.js). recent_transactions, savings and savings_transfers are optional:
// the dashboard hides the cards it has no data for.
// api() writes amounts in dollars and converts them to whatever unit the API uses.
const api = (amount) => (API_MONEY_IN_CENTS ? amount * 100 : amount);

export const dashboardRaw = {
  total_income: api(5000),
  total_expenses: api(2300),
  current_balance: api(2100),
  net_savings_rate: 54,
  savings_transfers: api(600),
  budget_overview: [
    {
      category: "FOOD",
      amount: api(400),
      spent: api(320),
      remaining_budget: api(80),
    },
    {
      category: "ENTERTAINMENT",
      amount: api(150),
      spent: api(180),
      remaining_budget: api(-30),
    },
  ],
  category_spending: [
    { category: "HOUSING", amount: api(1500) },
    { category: "FOOD", amount: api(320) },
    { category: "ENTERTAINMENT", amount: api(180) },
    { category: "UTILITIES", amount: api(180) },
    { category: "TRANSPORT", amount: api(120) },
  ],
  recent_transactions: [
    {
      id: "11",
      description: "Whole Foods",
      category: "FOOD",
      created_at: "2026-11-04T10:15:00Z",
      amount: api(120),
      transaction_flow: TRANSACTION_FLOW.EXPENSE,
    },
    {
      id: "10",
      description: "Lunch at Juniper",
      category: "FOOD",
      created_at: "2026-11-04T04:30:00Z",
      amount: api(45),
      transaction_flow: TRANSACTION_FLOW.EXPENSE,
    },
    {
      id: "9",
      description: "Design project",
      category: "FREELANCE",
      created_at: "2026-11-03T08:00:00Z",
      amount: api(500),
      transaction_flow: TRANSACTION_FLOW.INCOME,
    },
  ],
  savings: {
    total_saved: api(6000),
    goal_count: 2,
    added_this_month: api(600),
  },
};
