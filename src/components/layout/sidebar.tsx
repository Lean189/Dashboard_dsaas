"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Users,
    BarChart3,
    CreditCard,
    Settings,
    FileText,
    ChevronLeft,
    ChevronRight,
    Zap,
    Bell,
    HelpCircle,
    Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useState } from "react";

const NAV_ITEMS = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "Customers", href: "/dashboard/customers", icon: Users, badge: "1.2K" },
    { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    { label: "Revenue", href: "/dashboard/revenue", icon: CreditCard },
    { label: "Reports", href: "/dashboard/reports", icon: FileText },
];

const BOTTOM_ITEMS = [
    { label: "Team", href: "/dashboard/team", icon: Shield },
    { label: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: "3" },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
    { label: "Help", href: "/dashboard/help", icon: HelpCircle },
];

export function Sidebar() {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className={cn(
                "relative flex flex-col h-screen border-r border-border bg-sidebar transition-all duration-300 ease-in-out",
                collapsed ? "w-16" : "w-62"
            )}
        >
            {/* Logo */}
            <div className={cn("flex items-center gap-2.5 px-4 py-5", collapsed && "justify-center px-0")}>
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md">
                    <Zap className="w-4 h-4 text-primary-foreground fill-primary-foreground" />
                </div>
                {!collapsed && (
                    <div className="flex flex-col leading-none">
                        <span className="font-bold text-base tracking-tight text-foreground">BizFlow</span>
                        <span className="text-[10px] text-muted-foreground font-medium">Pro Plan</span>
                    </div>
                )}
            </div>

            <Separator />

            {/* Main Nav */}
            <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
                {!collapsed && (
                    <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                        Main
                    </p>
                )}
                {NAV_ITEMS.map((item) => {
                    const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    if (collapsed) {
                        return (
                            <Tooltip key={item.href}>
                                <TooltipTrigger render={
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center justify-center w-10 h-10 mx-auto rounded-lg transition-all duration-150",
                                            active
                                                ? "bg-primary text-primary-foreground shadow-sm"
                                                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </Link>
                                } />
                                <TooltipContent side="right">{item.label}</TooltipContent>
                            </Tooltip>
                        );
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 group",
                                active
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            )}
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            <span className="flex-1 truncate">{item.label}</span>
                            {item.badge && (
                                <Badge
                                    variant="secondary"
                                    className={cn(
                                        "text-[10px] h-5 px-1.5 font-semibold",
                                        active ? "bg-primary-foreground/20 text-primary-foreground border-0" : ""
                                    )}
                                >
                                    {item.badge}
                                </Badge>
                            )}
                        </Link>
                    );
                })}

                <Separator className="my-3" />

                {!collapsed && (
                    <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                        Manage
                    </p>
                )}
                {BOTTOM_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    const Icon = item.icon;

                    if (collapsed) {
                        return (
                            <Tooltip key={item.href}>
                                <TooltipTrigger render={
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "relative flex items-center justify-center w-10 h-10 mx-auto rounded-lg transition-all duration-150",
                                            active
                                                ? "bg-primary text-primary-foreground"
                                                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                        {item.badge && (
                                            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-primary text-[9px] text-primary-foreground font-bold flex items-center justify-center">
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                } />
                                <TooltipContent side="right">{item.label}</TooltipContent>
                            </Tooltip>
                        );
                    }

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                                active
                                    ? "bg-primary text-primary-foreground"
                                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            )}
                        >
                            <Icon className="w-4 h-4 flex-shrink-0" />
                            <span className="flex-1 truncate">{item.label}</span>
                            {item.badge && (
                                <Badge variant="secondary" className="text-[10px] h-5 px-1.5 font-semibold">
                                    {item.badge}
                                </Badge>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Collapse Toggle */}
            <div className="p-2 border-t border-border">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn("w-full h-8 text-muted-foreground hover:text-foreground", collapsed && "px-0")}
                >
                    {collapsed ? <ChevronRight className="w-4 h-4" /> : (
                        <><ChevronLeft className="w-4 h-4 mr-2" /><span className="text-xs">Collapse</span></>
                    )}
                </Button>
            </div>
        </aside>
    );
}
