import { apiClient } from "@/libs/apiClient";
import { API_PATHS } from "@/constants/api";
import { fromApiMoney, toApiMoney } from "@/utils/moneyUtil";
import { getMonthEnum } from "@/utils/timeUtil";
import { buildDetailPath } from "./commonService";

export function toBudget(raw) {
  return {
    id: raw.id,
    category: raw.category,
    budget_cycle: raw.budget_cycle,
    limit: fromApiMoney(raw.amount),
    spent: fromApiMoney(raw.spent ?? 0),
  };
}

export const budgetService = {
  async getBudgets({ year, month }) {
    const { data } = await apiClient.get(API_PATHS.budgets, {
      params: { year, month: getMonthEnum(month) },
    });
    return (data.items ?? []).map(toBudget);
  },

  async createBudget({ category, budget_cycle, amount }) {
    const { data } = await apiClient.post(API_PATHS.budgets, {
      category,
      budget_cycle,
      amount: toApiMoney(amount),
    });
    return data;
  },

  async updateBudget({ id, category, amount, budget_cycle }) {
    const { data } = await apiClient.put(
      buildDetailPath(API_PATHS.budgets, id),
      {
        category,
        budget_cycle,
        amount: toApiMoney(amount),
      },
    );

    return data;
  },

  async getBudget(id) {
    const { data } = await apiClient.get(
      buildDetailPath(API_PATHS.budgets, id),
    );

    return {
      id: data.id,
      category: data.category,
      budget_cycle: data.budget_cycle,
      limit: fromApiMoney(data.amount),
      created_month: data.created_month,
      year_created: data.year_created,
    };
  },
};
