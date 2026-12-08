import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services/userService";
import { useAuth } from "@/context/AuthContext";
import { queryKeys } from "@/constants/queryKeys";
import { DEFAULT_CURRENCY } from "@/constants/currencies";

export function useCurrentUser() {
  const { isAuthenticated } = useAuth();

  const {
    data: profile,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: queryKeys.userInfo,
    queryFn: userService.getUserInfo,
    enabled: isAuthenticated,
    // Only changes if the user edits their profile, so no background refetching.
    staleTime: Infinity,
  });

  return {
    profile,
    isPending,
    isError,
    refetch,
    currency: profile?.currency ?? DEFAULT_CURRENCY,
    fullName: profile
      ? `${profile.firstName} ${profile.lastName}`.trim()
      : "Your account",
    firstName: profile?.firstName ?? "",
    initials: profile
      ? `${profile.firstName[0] ?? ""}${profile.lastName[0] ?? ""}`.toUpperCase()
      : "",
  };
}
