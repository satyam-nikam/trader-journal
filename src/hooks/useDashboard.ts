import { getDashboardDataApi } from "@/features/Dashboard/dashboard.api";
import type { DashboardFilter } from "@/types/dashboard.types";
import { useQuery } from "@tanstack/react-query";

export const useGetDashboardData = (userId: number, filter: DashboardFilter) =>
  useQuery({
    queryKey: ["dashboard", userId, filter],
    queryFn: () => getDashboardDataApi(filter),
    enabled: userId > 0,
  });
