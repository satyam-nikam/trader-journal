"use client";

import { useState } from "react";
import { FiArrowUpRight, FiArrowDownRight, FiDollarSign, FiBarChart2, FiTrendingUp, FiTarget, FiShield } from "react-icons/fi";
import Graph from "@/components/common/Graph";
import useUserStore from "@/store/UserStore";
import { useGetDashboardData } from "@/hooks/useDashboard";
import type { DashboardFilter } from "@/types/dashboard.types";

const FILTERS = [
  { key: "10trades", label: "Last 10 trades" },
  { key: "30trades", label: "Last 30 trades" },
  { key: "30days", label: "Last 30 days trades" },
  { key: "3months", label: "Last 3 months trades" },
  { key: "6months", label: "Last 6 months trades" },
  { key: "1year", label: "Last 1 year trades" },
] as const;

const EMPTY = {
  stats: {
    profitableTrades: 0,
    lossTrades: 0,
    capitalUsed: 0,
    netPnL: 0,
    bestTrade: { amount: 0, percent: 0 },
    worstTrade: { amount: 0, percent: 0 },
    streak: { value: 0, type: "none" },
  },
  chartData: [] as { label: string; pnl: number; winRate: number; risk: number }[],
};

const statCards = [
  { key: "profitableTrades", title: "Profitable trades", icon: FiTrendingUp, accent: "from-emerald-500 to-lime-500", textColor: "text-emerald-600" },
  { key: "lossTrades", title: "Loss trades", icon: FiArrowDownRight, accent: "from-rose-500 to-orange-500", textColor: "text-rose-600" },
  { key: "capitalUsed", title: "Capital used", icon: FiDollarSign, accent: "from-sky-500 to-cyan-500", textColor: "text-sky-600" },
  { key: "netPnL", title: "Net profit / loss", icon: FiBarChart2, accent: "from-violet-500 to-fuchsia-500", textColor: "text-violet-600" },
  { key: "bestTrade", title: "Best trade", icon: FiTarget, accent: "from-amber-500 to-yellow-500", textColor: "text-amber-600" },
  { key: "worstTrade", title: "Worst trade", icon: FiShield, accent: "from-slate-600 to-slate-500", textColor: "text-slate-600" },
  { key: "streak", title: "Current streak", icon: FiArrowUpRight, accent: "from-indigo-500 to-blue-500", textColor: "text-indigo-600" },
] as const;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function Dashboard() {
  const { UserID } = useUserStore();
  const [selectedFilter, setSelectedFilter] = useState<DashboardFilter>("30days");
  const { data, isPending, error } = useGetDashboardData(UserID, selectedFilter);
  const currentData: typeof EMPTY = data ?? EMPTY;
  const status = error
    ? error.message
    : isPending
      ? "Loading trades…"
      : currentData.chartData.length === 0
        ? "No closed trades in this period"
        : `${currentData.chartData.length} closed trades`;

  const pnlSeries = [{
    name: "P/L",
    data: currentData.chartData.map((item) => item.pnl),
  }];

  const winSeries = [{
    name: "Win rate",
    data: currentData.chartData.map((item) => item.winRate),
  }];

  const riskSeries = [{
    name: "Risk",
    data: currentData.chartData.map((item) => item.risk),
  }];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_32%),linear-gradient(135deg,#f8fbff_0%,#f5f7fb_100%)] p-4 sm:p-6 lg:p-6">
      <div className="flex flex-col gap-6">
        <header className="rounded-3xl border border-slate-200/80 bg-violet-300 p-5 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.2)] backdrop-blur sm:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-[35%]">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Trader Analytics</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">Performance overview</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                Review your recent trading pulse with a polished snapshot of P/L, risk, streaks, and momentum.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 w-[65%]">
              {FILTERS.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setSelectedFilter(filter.key)}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-all ${selectedFilter === filter.key
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const value = currentData.stats[card.key as keyof typeof currentData.stats];
            const renderValue = () => {
              if (card.key === "capitalUsed") return formatCurrency(value as number);
              if (card.key === "bestTrade" || card.key === "worstTrade") {
                const trade = value as { amount: number; percent: number };
                return (
                  <div className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-slate-900">{formatCurrency(trade.amount)}</span>
                    <span className="text-sm text-slate-500">{trade.percent}%</span>
                  </div>
                );
              }
              if (card.key === "streak") {
                const streak = value as { value: number; type: string };
                return (
                  <div className="flex flex-col gap-1">
                    <span className="text-lg font-semibold text-slate-900">{streak.value} {streak.type}</span>
                    <span className="text-sm text-slate-500">trades in a row</span>
                  </div>
                );
              }
              if (card.key === "netPnL") {
                const pnl = value as number;
                const isPositive = pnl >= 0;
                return (
                  <div className={`flex items-center gap-1 text-lg font-semibold ${isPositive ? "text-emerald-600" : "text-rose-600"}`}>
                    {isPositive ? <FiArrowUpRight /> : <FiArrowDownRight />}
                    {formatCurrency(pnl)}
                  </div>
                );
              }
              return <span className="text-lg font-semibold text-slate-900">{value as number}</span>;
            };

            const Icon = card.icon;
            return (
              <div key={card.key} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-base text-slate-800 font-semibold">{card.title}</p>
                    <div className="mt-3">{renderValue()}</div>
                  </div>
                  <div className={`rounded-2xl bg-linear-to-br ${card.accent} p-3 text-white`}>
                    <Icon size={20} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Profit / loss trend</h2>
                <p className="text-sm text-slate-500">Bar chart for realized P/L across the selected window.</p>
              </div>
              <div className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">{status}</div>
            </div>
            <Graph
              type="bar"
              series={pnlSeries}
              options={{
                chart: { id: "pnl-chart" },
                xaxis: { categories: currentData.chartData.map((item) => item.label) },
                title: { text: "Amount (USD)", align: "left" as const },
                colors: ["#10b981"],
              }}
              height={320}
            />
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Win rate pulse</h2>
              <p className="text-sm text-slate-500">Momentum and consistency are reflected in this trend line.</p>
            </div>
            <Graph
              type="line"
              series={winSeries}
              options={{
                chart: { id: "win-rate-chart" },
                xaxis: { categories: currentData.chartData.map((item) => item.label) },
                title: { text: "Win rate (%)", align: "left" as const },
                colors: ["#6366f1"],
              }}
              height={320}
            />
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Risk profile</h2>
              <p className="text-sm text-slate-500">Risk/reward of each trade in the selection.</p>
            </div>
            <Graph
              type="area"
              series={riskSeries}
              options={{
                chart: { id: "risk-chart" },
                xaxis: { categories: currentData.chartData.map((item) => item.label) },
                title: { text: "Risk factor", align: "left" as const },
                colors: ["#f59e0b"],
              }}
              height={280}
            />
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-linear-to-br from-slate-900 via-slate-800 to-indigo-900 p-5 text-white shadow-sm">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_40%)]" />
            <div className="relative">
              <h2 className="text-lg font-semibold">Signal summary</h2>
              <p className="mt-2 text-sm text-slate-300">A compact summary of the selected analytics window.</p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="text-sm text-slate-300">Win / loss mix</span>
                  <span className="font-semibold">{currentData.stats.profitableTrades} / {currentData.stats.lossTrades}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="text-sm text-slate-300">Average trade size</span>
                  <span className="font-semibold">{formatCurrency(Math.round(currentData.stats.capitalUsed / Math.max(currentData.stats.profitableTrades + currentData.stats.lossTrades, 1)))}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm">
                  <span className="text-sm text-slate-300">Momentum</span>
                  <span className="font-semibold capitalize">{currentData.stats.streak.type}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
