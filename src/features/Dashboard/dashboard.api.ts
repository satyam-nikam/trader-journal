import { request } from "@/lib/api-client";
import type { DashboardFilter } from "@/types/dashboard.types";

export const getDashboardDataApi = (filter: DashboardFilter) =>
  request(`/api/dashboard/getDashboardData?filter=${filter}`);
