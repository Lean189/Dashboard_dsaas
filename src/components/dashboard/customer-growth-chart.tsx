"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockGrowthData } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-lg border border-border bg-popover/95 backdrop-blur-sm p-3 shadow-lg text-sm">
            <p className="font-semibold text-foreground mb-2">{label}</p>
            {payload.map((p: any) => (
                <p key={p.name} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.fill }} />
                    <span className="text-muted-foreground">{p.name}:</span>
                    <span className="font-semibold text-foreground">{p.value}</span>
                </p>
            ))}
        </div>
    );
};

export function CustomerGrowthChart() {
    const data = mockGrowthData.slice(-6);

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-base">Customer Growth</CardTitle>
                <CardDescription className="text-xs">New vs churned — last 6 months</CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
                <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" strokeOpacity={0.5} vertical={false} />
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }}
                            tickLine={false}
                            axisLine={false}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--color-muted)", opacity: 0.15 }} />
                        <Bar dataKey="new" name="New" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} maxBarSize={24} />
                        <Bar dataKey="churned" name="Churned" fill="var(--color-chart-5)" radius={[4, 4, 0, 0]} maxBarSize={24} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
