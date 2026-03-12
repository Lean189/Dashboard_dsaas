"use client";

import { Bell, Search, Moon, Sun, Settings, LogOut, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useTheme } from "next-themes";
import { Input } from "@/components/ui/input";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

interface HeaderProps {
    title: string;
    subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
    const { theme, setTheme } = useTheme();

    return (
        <header className="sticky top-0 z-30 flex items-center gap-4 px-6 h-16 border-b border-border bg-background/80 backdrop-blur-sm">
            {/* Title */}
            <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-foreground truncate">{title}</h1>
                {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
            </div>

            {/* Demo Mode Badge */}
            <div className="hidden sm:block">
                <Tooltip>
                    <TooltipTrigger render={
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 cursor-help gap-1.5 px-2 py-0.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Modo Demo
                        </Badge>
                    } />
                    <TooltipContent side="bottom" className="max-w-xs">
                        <p className="text-xs">Los datos mostrados son locales para fines de demostración. La integración con Supabase está lista para producción.</p>
                    </TooltipContent>
                </Tooltip>
            </div>

            {/* Search */}
            <div className="relative hidden md:flex items-center w-64">
                <Search className="absolute left-2.5 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <Input
                    placeholder="Search customers, transactions…"
                    className="pl-8 h-8 text-sm bg-muted/60 border-border/50 focus-visible:ring-primary/40"
                />
                <kbd className="absolute right-2 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded border border-border font-mono">
                    ⌘K
                </kbd>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1">
                {/* Theme toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-foreground"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                    <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>

                {/* Notifications */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-8 w-8 text-muted-foreground hover:text-foreground"
                    render={
                        <Link href="/dashboard/notifications">
                            <Bell className="h-4 w-4" />
                            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
                        </Link>
                    }
                />

                {/* User menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger render={
                        <Button
                            variant="ghost"
                            className="flex items-center gap-2 h-8 pl-2 pr-1 hover:bg-accent"
                        >
                            <Avatar className="h-6 w-6">
                                <AvatarFallback className="bg-primary/15 text-primary text-[10px] font-bold">
                                    AM
                                </AvatarFallback>
                            </Avatar>
                            <span className="hidden sm:block text-sm font-medium">Alex Morgan</span>
                            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                        </Button>
                    } />
                    <DropdownMenuContent align="end" className="w-52">
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm">Alex Morgan</span>
                                <span className="text-xs text-muted-foreground">alex@bizflow.app</span>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem render={
                                <Link href="/dashboard/settings">
                                    <Settings className="mr-2 h-4 w-4" />
                                    Settings
                                </Link>
                            } />
                            <DropdownMenuItem render={
                                <Link href="/dashboard/team">
                                    <User className="mr-2 h-4 w-4" />
                                    Team
                                </Link>
                            } />
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <LogOut className="mr-2 h-4 w-4" />
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
