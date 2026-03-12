"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { mockTransactions, mockMetrics } from "@/lib/mock-data";
import { formatCurrency, formatDate, getInitials } from "@/lib/utils";
import { DollarSign, TrendingUp, TrendingDown, RefreshCw, Download, ArrowUpCircle, ArrowDownCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const typeConfig = {
    income: { label: "Income", icon: ArrowUpCircle, color: "text-emerald-500" },
    expense: { label: "Expense", icon: ArrowDownCircle, color: "text-destructive" },
    refund: { label: "Refund", icon: RefreshCw, color: "text-amber-500" },
};
const statusConfig = {
    completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/20",
    failed: "bg-destructive/15 text-destructive border-destructive/20",
};

export default function RevenuePage() {
    const income = mockTransactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = mockTransactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const refunds = mockTransactions.filter((t) => t.type === "refund").reduce((s, t) => s + t.amount, 0);

    return (
        <DashboardLayout title="Revenue" subtitle="Track income, expenses and financial health.">
            {/* Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard title="Total Income" value={income} format="currency" trend={8.2} icon={DollarSign} iconColor="text-emerald-500" highlight />
                <MetricCard title="Total Expenses" value={expense} format="currency" trend={-3.1} icon={TrendingDown} iconColor="text-destructive" />
                <MetricCard title="Net Profit" value={income - expense} format="currency" trend={12.1} icon={TrendingUp} iconColor="text-primary" />
                <MetricCard title="Refunds" value={refunds} format="currency" icon={RefreshCw} iconColor="text-amber-500" />
            </div>

            {/* Transactions Table */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <div>
                        <CardTitle className="text-base">Recent Transactions</CardTitle>
                        <CardDescription className="text-xs">Last 10 financial entries</CardDescription>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => toast.success("Exporting transactions…")}>
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-1">
                        {mockTransactions.map((tx) => {
                            const cfg = typeConfig[tx.type];
                            const Icon = cfg.icon;
                            return (
                                <div
                                    key={tx.id}
                                    className="flex items-center gap-4 py-3 px-2 rounded-lg hover:bg-muted/40 transition-colors"
                                >
                                    <div className={cn("p-2 rounded-full bg-muted/60", tx.type === "income" ? "bg-emerald-500/10" : tx.type === "expense" ? "bg-destructive/10" : "bg-amber-500/10")}>
                                        <Icon className={cn("w-4 h-4", cfg.color)} />
                                    </div>
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback className="text-[10px] font-bold bg-primary/10 text-primary">
                                            {getInitials(tx.customerName)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-foreground">{tx.description}</p>
                                        <p className="text-xs text-muted-foreground">{tx.customerName} · {tx.category}</p>
                                    </div>
                                    <Badge variant="outline" className={cn("text-xs hidden sm:inline-flex", statusConfig[tx.status])}>
                                        {tx.status}
                                    </Badge>
                                    <div className="text-right flex-shrink-0">
                                        <p className={cn("text-sm font-bold", cfg.color)}>
                                            {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                                        </p>
                                        <p className="text-xs text-muted-foreground">{formatDate(tx.date)}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </DashboardLayout>
    );
}
