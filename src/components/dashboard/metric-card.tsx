"use client";

import { cn, formatCurrency, formatNumber } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: number; // positive = up, negative = down
    trendLabel?: string;
    icon: LucideIcon;
    iconColor?: string;
    format?: "currency" | "number" | "percent" | "raw";
    loading?: boolean;
    highlight?: boolean;
}

export function MetricCard({
    title,
    value,
    subtitle,
    trend,
    trendLabel,
    icon: Icon,
    iconColor = "text-primary",
    format = "raw",
    loading = false,
    highlight = false,
}: MetricCardProps) {
    const formattedValue =
        format === "currency"
            ? formatCurrency(Number(value))
            : format === "number"
                ? formatNumber(Number(value))
                : format === "percent"
                    ? `${value}%`
                    : value;

    const trendPositive = trend !== undefined && trend > 0;
    const trendNeutral = trend === 0;
    const TrendIcon = trendPositive ? TrendingUp : trendNeutral ? Minus : TrendingDown;

    if (loading) {
        return (
            <Card>
                <CardContent className="p-6 space-y-3">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-32" />
                    <Skeleton className="h-3 w-20" />
                </CardContent>
            </Card>
        );
    }

    return (
        <Card
            className={cn(
                "relative overflow-hidden transition-all duration-200 hover:shadow-md hover:-translate-y-0.5",
                highlight && "border-primary/40 bg-gradient-to-br from-primary/5 to-transparent"
            )}
        >
            {highlight && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
            )}
            <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                    <p className="text-sm font-medium text-muted-foreground">{title}</p>
                    <div className={cn("p-2 rounded-lg bg-muted/60", highlight && "bg-primary/10")}>
                        <Icon className={cn("w-4 h-4", iconColor)} />
                    </div>
                </div>

                <div className="space-y-1">
                    <p className="text-2xl font-bold tracking-tight text-foreground">
                        {formattedValue}
                    </p>
                    {subtitle && (
                        <p className="text-xs text-muted-foreground">{subtitle}</p>
                    )}
                </div>

                {trend !== undefined && (
                    <div className={cn(
                        "flex items-center gap-1 mt-3 text-xs font-semibold",
                        trendPositive ? "text-emerald-500" : trendNeutral ? "text-muted-foreground" : "text-destructive"
                    )}>
                        <TrendIcon className="w-3.5 h-3.5" />
                        <span>
                            {trend > 0 ? "+" : ""}{trend}% {trendLabel ?? "vs last month"}
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
