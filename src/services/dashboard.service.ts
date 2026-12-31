import { prisma } from "@/lib/db";
import type { DashboardFilter } from "@/types/dashboard.types";

type Row = {
  result: string | null;
  entryDate: string | null;
  totalPnl: number | null;
  capitalUsed: number | null;
  riskReward: number | null;
};

const LAST_TRADES: Partial<Record<DashboardFilter, number>> = { "10trades": 10, "30trades": 30 };
const LAST_DAYS: Partial<Record<DashboardFilter, number>> = { "30days": 30, "3months": 91, "6months": 182, "1year": 365 };

export const getDashboard = async (userId: number, filter: DashboardFilter) => {
  const days = LAST_DAYS[filter];
  const since = days ? new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10) : undefined;

  // Newest first so "last N" is really the last N; open trades have no P/L yet.
  const rows = await prisma.trade.findMany({
    where: { userId, tradeStatus: "closed", ...(since && { entryDate: { gte: since } }) },
    orderBy: [{ entryDate: "desc" }, { id: "desc" }],
    take: LAST_TRADES[filter],
  });
  const trades: Row[] = rows.reverse();

  let wins = 0;
  let losses = 0;
  let streak = { value: 0, type: "none" };
  const chartData = trades.map((t, i) => {
    if (t.result === "win") wins++;
    if (t.result === "loss") losses++;
    const type = t.result === "win" ? "winning" : t.result === "loss" ? "losing" : "breakeven";
    streak = { type, value: streak.type === type ? streak.value + 1 : 1 };
    return {
      label: `${t.entryDate?.slice(5) ?? ""} #${i + 1}`,
      pnl: t.totalPnl ?? 0,
      winRate: Math.round((wins / (i + 1)) * 100),
      risk: t.riskReward ?? 0,
    };
  });

  const byPnl = [...trades].sort((a, b) => (b.totalPnl ?? 0) - (a.totalPnl ?? 0));
  const summary = (t?: Row) => ({
    amount: t?.totalPnl ?? 0,
    percent: t?.capitalUsed ? Number((((t.totalPnl ?? 0) / t.capitalUsed) * 100).toFixed(1)) : 0,
  });

  return {
    stats: {
      profitableTrades: wins,
      lossTrades: losses,
      capitalUsed: trades.reduce((sum, t) => sum + (t.capitalUsed ?? 0), 0),
      netPnL: trades.reduce((sum, t) => sum + (t.totalPnl ?? 0), 0),
      bestTrade: summary(byPnl[0]),
      worstTrade: summary(byPnl.at(-1)),
      streak,
    },
    chartData,
  };
};
