import { apiClient } from "@/libs/apiClient";
import { API_PATHS } from "@/constants/api";
import { TRANSACTION_FLOW } from "@/enums";
import { formatEnumLabel } from "@/utils/enumUtil";
import { fromApiMoney, toApiMoney } from "@/utils/moneyUtil";
import { getMonthEnum } from "@/utils/timeUtil";
import { PAGE_SIZE } from "@/constants/transactions";
import { buildDetailPath } from "./commonService";

export function toTransaction(raw) {
  const amount = Math.abs(fromApiMoney(raw.amount));

  return {
    id: raw.id,
    description: raw.description,
    title: raw.description?.trim() || formatEnumLabel(raw.category),
    category: raw.category,
    flow: raw.transaction_flow,
    amount: raw.transaction_flow === TRANSACTION_FLOW.INCOME ? amount : -amount,
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
  };
}

export const transactionService = {
  // The API filters and pages on the server and answers { items, total, page, size }.
  // Empty filters are dropped (axios skips undefined params). `page` starts at 0.
  async getTransactions({
    year,
    month,
    flow,
    category,
    q,
    page = 0,
    size = PAGE_SIZE,
  }) {
    const { data } = await apiClient.get(API_PATHS.transactions, {
      params: {
        year,
        month: getMonthEnum(month),
        flow: flow || undefined,
        category: category || undefined,
        q: q?.trim() || undefined,
        page,
        size,
      },
    });
    return {
      items: data.items.map(toTransaction),
      total: data.total,
      page: data.page,
      size: data.size,
    };
  },

  async getTransaction(id) {
    const { data } = await apiClient.get(
      buildDetailPath(API_PATHS.transactions, id),
    );
    return toTransaction(data);
  },

  async createTransaction({ description, amount, category, transactionFlow }) {
    const { data } = await apiClient.post(API_PATHS.transactions, {
      description,
      amount: toApiMoney(amount),
      category,
      transaction_flow: transactionFlow,
    });
    return toTransaction(data);
  },

  async deleteTransaction(id) {
    await apiClient.delete(buildDetailPath(API_PATHS.transactions, id));
  },
};
