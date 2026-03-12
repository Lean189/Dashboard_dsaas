"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockCustomers } from "@/lib/mock-data";
import { formatCurrency, getInitials } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

export function TopCustomers() {
    const top = [...mockCustomers]
        .filter((c) => c.status === "active")
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);

    const maxRevenue = top[0]?.revenue ?? 1;

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">Top Customers</CardTitle>
                <CardDescription className="text-xs">By total revenue</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {top.map((customer, i) => (
                    <div key={customer.id} className="flex items-center gap-3">
                        <span className="text-xs font-bold text-muted-foreground w-4">{i + 1}</span>
                        <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarFallback className="text-[10px] font-bold bg-primary/10 text-primary">
                                {getInitials(customer.name)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">{customer.name}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <div className="h-1.5 rounded-full bg-muted flex-1">
                                    <div
                                        className="h-1.5 rounded-full bg-primary transition-all duration-500"
                                        style={{ width: `${(customer.revenue / maxRevenue) * 100}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                            <p className="text-sm font-bold text-foreground">{formatCurrency(customer.revenue)}</p>
                            <p className="text-[10px] text-muted-foreground">{customer.company}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
