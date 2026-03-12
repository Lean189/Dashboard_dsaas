"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockRevenueData } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PERIODS = ["3M", "6M", "12M"] as const;
type Period = typeof PERIODS[number];

const periodSlice: Record<Period, number> = { "3M": 3, "6M": 6, "12M": 12 };

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-border bg-popover/95 backdrop-blur-sm p-3 shadow-lg text-sm">
            <p className="font-semibold text-foreground mb-2">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} className="flex items-center gap-2" style={{ color: p.color }}>
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
                    <span className="text-muted-foreground">{p.name}:</span>
                    <span className="font-semibold text-foreground">{formatCurrency(p.value)}</span>
                </p>
            ))}
        </div>
    );
};

export function RevenueChart() {
    const [period, setPeriod] = useState<Period>("12M");
    const data = mockRevenueData.slice(-periodSlice[period]);

    return (
        <Card className="col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-base">Revenue Overview</CardTitle>
                    <CardDescription className="text-xs">Monthly revenue, expenses & profit</CardDescription>
                </div>
                <div className="flex items-center gap-1">
                    {PERIODS.map((p) => (
                        <Button
                            key={p}
                            variant="ghost"
                            size="sm"
                            onClick={() => setPeriod(p)}
                            className={cn(
                                "h-7 px-2.5 text-xs",
                                period === p && "bg-primary text-primary-foreground hover:bg-primary/90"
                            )}
                        >
                            {p}
                        </Button>
                    ))}
                </div>
            </CardHeader>
            <CardContent className="pt-2">
                <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-chart-1)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-chart-3)" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="var(--color-chart-3)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gradExpenses" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-chart-5)" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="var(--color-chart-5)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} />
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            tickFormatter={(v) => `$${v / 1000}k`}
                            tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => <span style={{ fontSize: 11, color: "var(--color-muted-foreground)" }}>{value}</span>}
                        />
                        <Area
                            type="monotone"
                            dataKey="revenue"
                            name="Revenue"
                            stroke="var(--color-chart-1)"
                            strokeWidth={2}
                            fill="url(#gradRevenue)"
                        />
                        <Area
                            type="monotone"
                            dataKey="profit"
                            name="Profit"
                            stroke="var(--color-chart-3)"
                            strokeWidth={2}
                            fill="url(#gradProfit)"
                        />
                        <Area
                            type="monotone"
                            dataKey="expenses"
                            name="Expenses"
                            stroke="var(--color-chart-5)"
                            strokeWidth={2}
                            fill="url(#gradExpenses)"
                            strokeDasharray="5 5"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
