"use client";

import { useState } from "react";
import {
    useReactTable,
    getCoreRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    flexRender,
    type ColumnDef,
    type SortingState,
} from "@tanstack/react-table";
import { useQuery } from "@tanstack/react-query";
import { DataService } from "@/lib/data-service";
import { type Customer, type CustomerStatus } from "@/lib/mock-data";
import { formatCurrency, formatDate, getInitials } from "@/lib/utils";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Search, Plus, Download, MoreHorizontal, ArrowUpDown,
    Users, UserCheck, UserX, TrendingUp, ChevronLeft, ChevronRight,
    Loader2
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const statusConfig: Record<CustomerStatus, { label: string; class: string }> = {
    active: { label: "Active", class: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
    inactive: { label: "Inactive", class: "bg-muted text-muted-foreground border-border" },
    prospect: { label: "Prospect", class: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/20" },
};

const columns: ColumnDef<Customer>[] = [
    {
        accessorKey: "name",
        header: ({ column }) => (
            <Button variant="ghost" size="sm" className="-ml-3 h-8 font-semibold"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Customer <ArrowUpDown className="ml-1.5 h-3.5 w-3.5" />
            </Button>
        ),
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-[10px] font-bold bg-primary/10 text-primary">
                        {getInitials(row.original.name)}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold text-sm text-foreground">{row.original.name}</p>
                    <p className="text-xs text-muted-foreground">{row.original.email}</p>
                </div>
            </div>
        ),
    },
    {
        accessorKey: "company",
        header: "Company",
        cell: ({ row }) => (
            <span className="text-sm text-foreground">{row.original.company}</span>
        ),
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const cfg = statusConfig[row.original.status];
            return (
                <Badge variant="outline" className={cn("text-xs font-semibold", cfg.class)}>
                    {cfg.label}
                </Badge>
            );
        },
    },
    {
        accessorKey: "revenue",
        header: ({ column }) => (
            <Button variant="ghost" size="sm" className="-ml-3 h-8 font-semibold"
                onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
                Revenue <ArrowUpDown className="ml-1.5 h-3.5 w-3.5" />
            </Button>
        ),
        cell: ({ row }) => (
            <span className="text-sm font-semibold text-foreground">
                {row.original.revenue > 0 ? formatCurrency(row.original.revenue) : "—"}
            </span>
        ),
    },
    {
        accessorKey: "tags",
        header: "Tags",
        cell: ({ row }) => (
            <div className="flex gap-1 flex-wrap">
                {row.original.tags.slice(0, 2).map((t) => (
                    <Badge key={t} variant="secondary" className="text-[10px] px-1.5 h-5">
                        {t}
                    </Badge>
                ))}
            </div>
        ),
    },
    {
        accessorKey: "joinedAt",
        header: "Joined",
        cell: ({ row }) => (
            <span className="text-sm text-muted-foreground">
                {formatDate(row.original.joinedAt)}
            </span>
        ),
    },
    {
        id: "actions",
        cell: ({ row }) => (
            <DropdownMenu>
                <DropdownMenuTrigger render={
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                } />
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => toast.info(`Viewing ${row.original.name}`)}>
                        View details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => toast.info("Edit coming soon")}>
                        Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive focus:text-destructive"
                        onClick={() => toast.error(`Deleted ${row.original.name}`)}>
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
    },
];

export default function CustomersPage() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const handleStatusChange = (value: string | null) => {
        if (value) setStatusFilter(value);
    };

    const { data: customers = [], isLoading } = useQuery({
        queryKey: ["customers"],
        queryFn: () => DataService.getCustomers(),
    });

    const filtered = customers.filter((c) =>
        statusFilter === "all" ? true : c.status === statusFilter
    );

    const table = useReactTable({
        data: filtered,
        columns,
        state: { sorting, globalFilter },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize: 8 } },
    });

    const stats = {
        total: customers.length,
        active: customers.filter((c) => c.status === "active").length,
        inactive: customers.filter((c) => c.status === "inactive").length,
        totalRevenue: customers.reduce((s, c) => s + c.revenue, 0),
    };

    return (
        <DashboardLayout title="Customers" subtitle="Manage and track your client relationships.">
            {/* Mini Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Customers", value: isLoading ? "..." : stats.total, icon: Users, color: "text-primary" },
                    { label: "Active", value: isLoading ? "..." : stats.active, icon: UserCheck, color: "text-emerald-500" },
                    { label: "Inactive", value: isLoading ? "..." : stats.inactive, icon: UserX, color: "text-muted-foreground" },
                    { label: "Total Revenue", value: isLoading ? "..." : formatCurrency(stats.totalRevenue), icon: TrendingUp, color: "text-violet-500" },
                ].map((s) => (
                    <Card key={s.label} className="hover:shadow-md transition-shadow">
                        <CardContent className="flex items-center gap-3 p-4">
                            <div className="p-2 bg-muted/60 rounded-lg">
                                <s.icon className={cn("w-4 h-4", s.color)} />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">{s.label}</p>
                                <p className="font-bold text-foreground">{s.value}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Table Card */}
            <Card>
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 border-b border-border">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search customers…"
                            value={globalFilter}
                            onChange={(e) => setGlobalFilter(e.target.value)}
                            className="pl-9 h-9"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={handleStatusChange as any}>
                        <SelectTrigger className="w-36 h-9">
                            <SelectValue placeholder="All status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="prospect">Prospect</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="flex gap-2 ml-auto sm:ml-0">
                        <Button variant="outline" size="sm" className="h-9"
                            onClick={() => toast.success("Exporting customers CSV…")}>
                            <Download className="w-4 h-4 mr-2" />
                            Export
                        </Button>
                        <Button size="sm" className="h-9"
                            onClick={() => toast.info("New customer form coming soon")}>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Customer
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((hg) => (
                            <TableRow key={hg.id} className="hover:bg-transparent">
                                {hg.headers.map((h) => (
                                    <TableHead key={h.id} className="text-xs">
                                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id} className="group hover:bg-muted/30">
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="py-3">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-32 text-center">
                                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                        {isLoading ? (
                                            <Loader2 className="w-8 h-8 animate-spin" />
                                        ) : (
                                            <>
                                                <Users className="w-8 h-8 opacity-30" />
                                                <p className="text-sm">No customers found</p>
                                            </>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                        Showing {table.getState().pagination.pageIndex * 8 + 1}–
                        {Math.min((table.getState().pagination.pageIndex + 1) * 8, filtered.length)} of {filtered.length}
                    </p>
                    <div className="flex items-center gap-1">
                        <Button variant="outline" size="icon" className="h-7 w-7"
                            onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                            <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="text-xs text-muted-foreground px-2">
                            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                        </span>
                        <Button variant="outline" size="icon" className="h-7 w-7"
                            onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                            <ChevronRight className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </Card>
        </DashboardLayout>
    );
}
