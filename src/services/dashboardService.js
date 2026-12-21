import { apiClient } from "@/libs/apiClient";
import { API_PATHS } from "@/constants/api";
import { API_MONEY_IN_CENTS } from "@/constants/app";
import { TRANSACTION_FLOW } from "@/enums/transactionFlow";
import { withShares } from "@/utils/mathUtil";
import { formatEnumLabel } from "@/utils/enumUtil";
import { getMonthEnum } from "@/utils/timeUtil";
import { dashboardRaw } from "@/services/mocks/dashboardRaw";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";
const num = (value) => Number(value) || 0;
const money = (value) => (API_MONEY_IN_CENTS ? num(value) / 100 : num(value));

// The only place that knows the backend's response shape. Everything past here uses the
// view model it returns, so a backend change means editing this one function.
export function toDashboard(raw) {
  const income = money(raw.total_income);
  const expenses = money(raw.total_expenses);

  const spending = (raw.category_spending ?? [])
    .map((item) => ({
      name: formatEnumLabel(item.category),
      // The API currently names this `total`; `amount` is what it is planned to become.
      amount: money(item.amount ?? item.total),
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount);
  // Prefer the sum of categories so the donut and its legend always agree.
  const totalSpent =
    spending.reduce((sum, item) => sum + item.amount, 0) || expenses;

  // null when there is no income to measure against.
  const rate =
    raw.net_savings_rate == null ? Number.NaN : Number(raw.net_savings_rate);
  // The API's key is `recent_transaction` for now; `recent_transactions` is what it should be.
  const recent = raw.recent_transactions ?? raw.recent_transaction;

  return {
    income,
    expenses,
    // Money moved to savings goals this month.
    savingsTransfers: money(raw.savings_transfers),
    balance: money(raw.current_balance),
    // The API sends a percentage like 24.53; show it whole, or "—" when there is no income.
    savingsRate: income > 0 && Number.isFinite(rate) ? Math.round(rate) : null,
    unspent: income - expenses,
    budgets: (raw.budget_overview ?? []).map((b) => ({
      id: b.category, // one budget per category; the API sends no budget id here
      category: formatEnumLabel(b.category),
      spent: money(b.spent),
      limit: money(b.amount),
    })),
    categorySpending: withShares(spending, totalSpent),
    totalSpent,
    // Optional: null when the API doesn't send them, and the page hides those cards.
    recentTransactions: recent
      ? recent.map((t) => ({
          id: t.id,
          title: t.description?.trim() || formatEnumLabel(t.category),
          category: formatEnumLabel(t.category),
          date: t.created_at,
          // Expenses are negative, income positive.
          amount:
            t.transaction_flow === TRANSACTION_FLOW.INCOME
              ? Math.abs(money(t.amount))
              : -Math.abs(money(t.amount)),
        }))
      : null,
    savings: raw.savings
      ? {
          totalSaved: money(raw.savings.total_saved),
          goalCount: num(raw.savings.goal_count),
          addedThisPeriod: money(raw.savings.added_this_month),
        }
      : null,
  };
}

export const dashboardService = {
  async getDashboard({ year, month }) {
    if (USE_MOCKS) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      return toDashboard(dashboardRaw);
    }
    const { data } = await apiClient.get(API_PATHS.dashboard, {
      params: { year, month: getMonthEnum(month) },
    });
    return toDashboard(data);
  },
};
