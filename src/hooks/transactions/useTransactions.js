import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { transactionService } from "@/services/transactionService";
import { queryKeys } from "@/constants/queryKeys";
import { PAGE_SIZE } from "@/constants/transactions";

// One page of the month's transactions. The server applies the filters, so every
// year/month/filter/page combination is its own cached query.
export function useTransactions({ year, month, flow, category, q, page }) {
  const params = { year, month, flow, category, q, page, size: PAGE_SIZE };

  return useQuery({
    queryKey: queryKeys.transactionList(params),
    queryFn: () => transactionService.getTransactions(params),
    // Keep the old rows on screen while the next page or filter loads.
    placeholderData: keepPreviousData,
  });
}
