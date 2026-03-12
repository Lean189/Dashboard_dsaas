"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CustomerGrowthChart } from "@/components/dashboard/customer-growth-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { mockMetrics, mockRevenueData } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { BarChart3, DollarSign, Users, TrendingDown, Activity } from "lucide-react";

const categoryData = [
    { name: "Subscription", value: 38400, color: "var(--color-chart-1)" },
    { name: "Services", value: 8200, color: "var(--color-chart-2)" },
    { name: "Add-ons", value: 4600, color: "var(--color-chart-3)" },
    { name: "One-time", value: 2000, color: "var(--color-chart-4)" },
];

const CustomPieTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-border bg-popover/95 p-3 shadow-lg text-sm">
            <p className="font-semibold">{payload[0].name}</p>
            <p className="text-muted-foreground">{formatCurrency(payload[0].value)}</p>
            <p className="text-xs text-muted-foreground">{payload[0].payload.pct}% of revenue</p>
        </div>
    );
};

const totalRevenue = categoryData.reduce((s, c) => s + c.value, 0);
const pieData = categoryData.map((d) => ({
    ...d,
    pct: ((d.value / totalRevenue) * 100).toFixed(1),
}));

export default function AnalyticsPage() {
    return (
        <DashboardLayout title="Analytics" subtitle="Deep dive into your business performance metrics.">
            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard title="MRR" value={mockMetrics.mrr} format="currency" trend={mockMetrics.mrrGrowth} icon={DollarSign} iconColor="text-primary" highlight />
                <MetricCard title="Total Customers" value={mockMetrics.customers} format="number" trend={mockMetrics.customersGrowth} icon={Users} iconColor="text-blue-500" />
                <MetricCard title="Churn Rate" value={mockMetrics.churnRate} format="percent" trend={mockMetrics.churnDelta} icon={TrendingDown} iconColor="text-amber-500" />
                <MetricCard title="Conversion Rate" value={`${mockMetrics.conversionRate}%`} subtitle="Prospects to paying" icon={Activity} iconColor="text-emerald-500" />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <RevenueChart />
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-base">Revenue Breakdown</CardTitle>
                        <CardDescription className="text-xs">By category (this month)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={85}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomPieTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2 mt-2">
                            {pieData.map((item) => (
                                <div key={item.name} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                                        <span className="text-muted-foreground">{item.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="secondary" className="text-[10px]">{item.pct}%</Badge>
                                        <span className="font-semibold text-foreground">{formatCurrency(item.value)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Growth Chart */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <CustomerGrowthChart />
                {/* Quarterly Summary */}
                <Card>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base">Quarterly Summary</CardTitle>
                        <CardDescription className="text-xs">Q1 2026 performance</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {[
                            { label: "Revenue Q1", value: mockRevenueData.slice(-3).reduce((s, r) => s + r.revenue, 0), prev: 124700, format: "currency" as const },
                            { label: "Profit Q1", value: mockRevenueData.slice(-3).reduce((s, r) => s + r.profit, 0), prev: 89200, format: "currency" as const },
                            { label: "New Customers", value: 139, prev: 118, format: "number" as const },
                            { label: "Avg ARPU", value: mockMetrics.arpu, prev: 39.1, format: "raw" as const },
                        ].map((row) => {
                            const growth = (((row.value - row.prev) / row.prev) * 100).toFixed(1);
                            const positive = row.value >= row.prev;
                            return (
                                <div key={row.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                                    <span className="text-sm text-muted-foreground">{row.label}</span>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-foreground">
                                            {row.format === "currency" ? formatCurrency(row.value as number)
                                                : row.format === "number" ? row.value
                                                    : `$${row.value}`}
                                        </p>
                                        <p className={`text-xs font-semibold ${positive ? "text-emerald-500" : "text-destructive"}`}>
                                            {positive ? "+" : ""}{growth}% vs Q4 2025
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
}
