export const DASHBOARD_FILTERS = ["10trades", "30trades", "30days", "3months", "6months", "1year"] as const;
export type DashboardFilter = (typeof DASHBOARD_FILTERS)[number];
