import { useQuery } from "@tanstack/react-query";
import { budgetService } from "@/services/budgetService";
import { queryKeys } from "@/constants/queryKeys";

export function useBudget(id) {
  return useQuery({
    queryKey: queryKeys.budget(id),
    queryFn: () => budgetService.getBudget(id),
    enabled: Boolean(id),
  });
}
