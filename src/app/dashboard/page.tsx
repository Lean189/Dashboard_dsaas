"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { MetricCard } from "@/components/dashboard/metric-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CustomerGrowthChart } from "@/components/dashboard/customer-growth-chart";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { TopCustomers } from "@/components/dashboard/top-customers";
import { mockMetrics } from "@/lib/mock-data";
import {
    DollarSign,
    Users,
    TrendingDown,
    TrendingUp,
    Star,
    Activity,
} from "lucide-react";

export default function DashboardPage() {
    return (
        <DashboardLayout
            title="Overview"
            subtitle="Welcome back, Alex — here's what's happening."
        >
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                <MetricCard
                    title="Monthly Revenue"
                    value={mockMetrics.mrr}
                    format="currency"
                    trend={mockMetrics.mrrGrowth}
                    icon={DollarSign}
                    iconColor="text-primary"
                    highlight
                />
                <MetricCard
                    title="Annual Run Rate"
                    value={mockMetrics.arr}
                    format="currency"
                    subtitle="ARR projection"
                    icon={TrendingUp}
                    iconColor="text-emerald-500"
                />
                <MetricCard
                    title="Total Customers"
                    value={mockMetrics.customers}
                    format="number"
                    trend={mockMetrics.customersGrowth}
                    subtitle={`${mockMetrics.newCustomers} new this month`}
                    icon={Users}
                    iconColor="text-blue-500"
                />
                <MetricCard
                    title="Churn Rate"
                    value={mockMetrics.churnRate}
                    format="percent"
                    trend={mockMetrics.churnDelta}
                    trendLabel="vs last month"
                    icon={TrendingDown}
                    iconColor="text-amber-500"
                />
                <MetricCard
                    title="Avg Revenue / User"
                    value={`$${mockMetrics.arpu}`}
                    subtitle={`LTV: $${mockMetrics.ltv}`}
                    icon={Activity}
                    iconColor="text-violet-500"
                />
                <MetricCard
                    title="NPS Score"
                    value={mockMetrics.nps}
                    subtitle="Net Promoter Score"
                    trend={2}
                    trendLabel="vs last quarter"
                    icon={Star}
                    iconColor="text-yellow-500"
                />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <RevenueChart />
                <CustomerGrowthChart />
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                <div className="xl:col-span-2">
                    <TopCustomers />
                </div>
                <ActivityFeed />
            </div>
        </DashboardLayout>
    );
}
