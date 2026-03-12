"use client";

import * as React from "react";
import {
    Calculator,
    Calendar,
    CreditCard,
    Settings,
    Smile,
    User,
    Users,
    LayoutDashboard,
    Search,
    Plus,
    FileText,
    Shield,
    Bell,
    LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command";
import { toast } from "sonner";

export function CommandPalette() {
    const [open, setOpen] = React.useState(false);
    const router = useRouter();

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const runCommand = React.useCallback((command: () => void) => {
        setOpen(false);
        command();
    }, []);

    return (
        <>
            <CommandDialog open={open} onOpenChange={setOpen}>
                <CommandInput placeholder="Type a command or search..." />
                <CommandList className="max-h-[300px] overflow-y-auto">
                    <CommandEmpty>No results found.</CommandEmpty>

                    <CommandGroup heading="Navigation">
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            <span>Dashboard Overview</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/customers"))}>
                            <Users className="mr-2 h-4 w-4" />
                            <span>Customers List</span>
                            <CommandShortcut>⌘C</CommandShortcut>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/analytics"))}>
                            <Calculator className="mr-2 h-4 w-4" />
                            <span>Analytics & Metrics</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/revenue"))}>
                            <CreditCard className="mr-2 h-4 w-4" />
                            <span>Revenue & Transactions</span>
                        </CommandItem>
                    </CommandGroup>

                    <CommandSeparator />

                    <CommandGroup heading="Quick Actions">
                        <CommandItem onSelect={() => runCommand(() => toast.info("New customer form..."))}>
                            <Plus className="mr-2 h-4 w-4" />
                            <span>New Customer</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => toast.info("New transaction..."))}>
                            <Plus className="mr-2 h-4 w-4" />
                            <span>New Transaction</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => toast.success("Exporting report..."))}>
                            <FileText className="mr-2 h-4 w-4" />
                            <span>Export Monthly Report</span>
                        </CommandItem>
                    </CommandGroup>

                    <Separator />

                    <CommandGroup heading="Settings">
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/settings"))}>
                            <User className="mr-2 h-4 w-4" />
                            <span>Personal Profile</span>
                            <CommandShortcut>⌘P</CommandShortcut>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/team"))}>
                            <Shield className="mr-2 h-4 w-4" />
                            <span>Team Settings</span>
                        </CommandItem>
                        <CommandItem onSelect={() => runCommand(() => router.push("/dashboard/settings"))}>
                            <Settings className="mr-2 h-4 w-4" />
                            <span>Organization Settings</span>
                            <CommandShortcut>⌘S</CommandShortcut>
                        </CommandItem>
                        <CommandItem className="text-destructive focus:bg-destructive/10" onSelect={() => runCommand(() => toast.error("Logging out..."))}>
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Logout System</span>
                        </CommandItem>
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    );
}

function Separator() {
    return <div className="h-px bg-border my-1 mx-[-4px]" />;
}
