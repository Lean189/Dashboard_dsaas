"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { mockActivity } from "@/lib/mock-data";
import { getInitials } from "@/lib/utils";
import { Users, DollarSign, Settings, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const typeConfig = {
    customer: { icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    transaction: { icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    team: { icon: Users, color: "text-violet-500", bg: "bg-violet-500/10" },
    system: { icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
};

export function ActivityFeed() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {mockActivity.map((item, i) => {
                    const config = typeConfig[item.type];
                    const Icon = config.icon;

                    return (
                        <div
                            key={item.id}
                            className="flex items-start gap-3 animate-fade-in"
                            style={{ animationDelay: `${i * 50}ms` }}
                        >
                            <div className={cn("flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center", config.bg)}>
                                {item.user === "System" ? (
                                    <Icon className={cn("w-4 h-4", config.color)} />
                                ) : (
                                    <span className={cn("text-[11px] font-bold", config.color)}>
                                        {getInitials(item.user)}
                                    </span>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-foreground leading-snug">
                                    <span className="font-semibold">{item.user}</span>{" "}
                                    <span className="text-muted-foreground">{item.action}</span>{" "}
                                    <span className="font-medium">{item.target}</span>
                                </p>
                                <p className="text-[11px] text-muted-foreground mt-0.5">{item.time}</p>
                            </div>
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    );
}
