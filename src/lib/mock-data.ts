// ─────────────────────────────────────────────────────────────
// Mock Data — BizFlow SaaS Dashboard
// Used for demo/portfolio; replace with real Supabase queries
// ─────────────────────────────────────────────────────────────

export type CustomerStatus = "active" | "inactive" | "prospect";
export type TransactionType = "income" | "expense" | "refund";
export type TransactionStatus = "completed" | "pending" | "failed";
export type UserRole = "owner" | "admin" | "member" | "viewer";

export interface Customer {
    id: string;
    name: string;
    email: string;
    company: string;
    phone: string;
    status: CustomerStatus;
    revenue: number;
    avatar?: string;
    tags: string[];
    joinedAt: string;
    lastActivity: string;
}

export interface Transaction {
    id: string;
    customerId: string;
    customerName: string;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
    category: string;
    description: string;
    date: string;
}

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar?: string;
    joinedAt: string;
    lastSeen: string;
}

export interface ActivityItem {
    id: string;
    user: string;
    avatar?: string;
    action: string;
    target: string;
    time: string;
    type: "customer" | "transaction" | "team" | "system";
}

export interface RevenuePoint {
    month: string;
    revenue: number;
    expenses: number;
    profit: number;
}

export interface CustomerGrowthPoint {
    month: string;
    new: number;
    churned: number;
    total: number;
}

// ─── Customers ────────────────────────────────────────────────
export const mockCustomers: Customer[] = [
    { id: "c1", name: "Sophia Carter", email: "sophia@acmecorp.com", company: "Acme Corp", phone: "+1 555-0101", status: "active", revenue: 28500, tags: ["enterprise", "saas"], joinedAt: "2024-01-15", lastActivity: "2026-03-06" },
    { id: "c2", name: "James Thornton", email: "james@globaltech.io", company: "GlobalTech", phone: "+1 555-0102", status: "active", revenue: 42000, tags: ["enterprise"], joinedAt: "2023-11-20", lastActivity: "2026-03-05" },
    { id: "c3", name: "Elena Rodriguez", email: "elena@startx.com", company: "StartX", phone: "+1 555-0103", status: "active", revenue: 9800, tags: ["startup", "cloud"], joinedAt: "2024-06-10", lastActivity: "2026-03-04" },
    { id: "c4", name: "Marcus Lee", email: "marcus@finova.com", company: "Finova", phone: "+1 555-0104", status: "inactive", revenue: 15200, tags: ["fintech"], joinedAt: "2024-03-01", lastActivity: "2026-01-20" },
    { id: "c5", name: "Priya Patel", email: "priya@nexacloud.com", company: "NexaCloud", phone: "+1 555-0105", status: "active", revenue: 63000, tags: ["enterprise", "cloud"], joinedAt: "2023-08-15", lastActivity: "2026-03-07" },
    { id: "c6", name: "Oliver Bennett", email: "oliver@devstudio.co", company: "DevStudio", phone: "+1 555-0106", status: "prospect", revenue: 0, tags: ["startup"], joinedAt: "2026-02-28", lastActivity: "2026-03-01" },
    { id: "c7", name: "Zara Kim", email: "zara@healthplus.io", company: "HealthPlus", phone: "+1 555-0107", status: "active", revenue: 33400, tags: ["health", "saas"], joinedAt: "2024-05-20", lastActivity: "2026-03-06" },
    { id: "c8", name: "Nathan Walsh", email: "nathan@databridge.com", company: "DataBridge", phone: "+1 555-0108", status: "active", revenue: 21800, tags: ["data", "enterprise"], joinedAt: "2024-09-05", lastActivity: "2026-03-03" },
    { id: "c9", name: "Isabella Torres", email: "isabella@mediacraft.com", company: "MediaCraft", phone: "+1 555-0109", status: "inactive", revenue: 7600, tags: ["media"], joinedAt: "2024-07-12", lastActivity: "2026-02-10" },
    { id: "c10", name: "Dylan Cooper", email: "dylan@edgeapps.io", company: "EdgeApps", phone: "+1 555-0110", status: "active", revenue: 18900, tags: ["cloud", "saas"], joinedAt: "2024-10-25", lastActivity: "2026-03-05" },
    { id: "c11", name: "Amara Osei", email: "amara@logisticx.com", company: "LogisticX", phone: "+1 555-0111", status: "active", revenue: 45200, tags: ["logistics", "enterprise"], joinedAt: "2023-12-01", lastActivity: "2026-03-07" },
    { id: "c12", name: "Lucas Müller", email: "lucas@techvault.de", company: "TechVault", phone: "+49 555-0112", status: "prospect", revenue: 0, tags: ["startup", "eu"], joinedAt: "2026-03-01", lastActivity: "2026-03-02" },
];

// ─── Transactions ──────────────────────────────────────────────
export const mockTransactions: Transaction[] = [
    { id: "t1", customerId: "c5", customerName: "Priya Patel", amount: 5250, type: "income", status: "completed", category: "Subscription", description: "Enterprise Plan — March", date: "2026-03-01" },
    { id: "t2", customerId: "c2", customerName: "James Thornton", amount: 3500, type: "income", status: "completed", category: "Subscription", description: "Pro Plan — March", date: "2026-03-02" },
    { id: "t3", customerId: "c11", customerName: "Amara Osei", amount: 1200, type: "expense", status: "completed", category: "Infrastructure", description: "AWS hosting costs", date: "2026-03-03" },
    { id: "t4", customerId: "c1", customerName: "Sophia Carter", amount: 2375, type: "income", status: "completed", category: "Subscription", description: "Enterprise Plan — March", date: "2026-03-03" },
    { id: "t5", customerId: "c7", customerName: "Zara Kim", amount: 2785, type: "income", status: "completed", category: "Subscription", description: "Pro Plan — March", date: "2026-03-04" },
    { id: "t6", customerId: "c4", customerName: "Marcus Lee", amount: 780, type: "refund", status: "completed", category: "Refund", description: "Partial refund — unused seats", date: "2026-03-04" },
    { id: "t7", customerId: "c3", customerName: "Elena Rodriguez", amount: 816, type: "income", status: "completed", category: "Subscription", description: "Starter Plan — March", date: "2026-03-05" },
    { id: "t8", customerId: "c8", customerName: "Nathan Walsh", amount: 490, type: "expense", status: "pending", category: "Marketing", description: "Google Ads campaign", date: "2026-03-05" },
    { id: "t9", customerId: "c10", customerName: "Dylan Cooper", amount: 1575, type: "income", status: "pending", category: "Subscription", description: "Pro Plan — March", date: "2026-03-06" },
    { id: "t10", customerId: "c5", customerName: "Priya Patel", amount: 350, type: "expense", status: "completed", category: "Tools", description: "Third-party integration fee", date: "2026-03-06" },
];

// ─── Team ──────────────────────────────────────────────────────
export const mockTeam: TeamMember[] = [
    { id: "u1", name: "Alex Morgan", email: "alex@bizflow.app", role: "owner", joinedAt: "2023-01-01", lastSeen: "2026-03-07T10:42:00" },
    { id: "u2", name: "Sarah Chen", email: "sarah@bizflow.app", role: "admin", joinedAt: "2023-06-15", lastSeen: "2026-03-07T09:30:00" },
    { id: "u3", name: "Raj Kumar", email: "raj@bizflow.app", role: "member", joinedAt: "2024-02-10", lastSeen: "2026-03-06T18:00:00" },
    { id: "u4", name: "Emma Wilson", email: "emma@bizflow.app", role: "viewer", joinedAt: "2024-09-01", lastSeen: "2026-03-05T14:20:00" },
];

// ─── Activity Feed ─────────────────────────────────────────────
export const mockActivity: ActivityItem[] = [
    { id: "a1", user: "Sarah Chen", action: "added new customer", target: "Lucas Müller", time: "2m ago", type: "customer" },
    { id: "a2", user: "Alex Morgan", action: "recorded transaction", target: "$5,250 from Priya Patel", time: "18m ago", type: "transaction" },
    { id: "a3", user: "Raj Kumar", action: "updated profile", target: "Elena Rodriguez", time: "45m ago", type: "customer" },
    { id: "a4", user: "System", action: "subscription renewed", target: "NexaCloud — Enterprise Plan", time: "2h ago", type: "system" },
    { id: "a5", user: "Sarah Chen", action: "invited", target: "oliver@devstudio.co to the team", time: "3h ago", type: "team" },
    { id: "a6", user: "Alex Morgan", action: "processed refund", target: "$780 for Marcus Lee", time: "5h ago", type: "transaction" },
    { id: "a7", user: "Raj Kumar", action: "exported report", target: "Customers Q1 2026.csv", time: "6h ago", type: "system" },
    { id: "a8", user: "System", action: "churn alert", target: "Isabella Torres — 45 days inactive", time: "1d ago", type: "system" },
];

// ─── Revenue Chart Data ────────────────────────────────────────
export const mockRevenueData: RevenuePoint[] = [
    { month: "Apr '25", revenue: 28400, expenses: 8200, profit: 20200 },
    { month: "May '25", revenue: 32100, expenses: 9100, profit: 23000 },
    { month: "Jun '25", revenue: 31500, expenses: 10200, profit: 21300 },
    { month: "Jul '25", revenue: 35800, expenses: 9800, profit: 26000 },
    { month: "Aug '25", revenue: 38200, expenses: 11000, profit: 27200 },
    { month: "Sep '25", revenue: 36900, expenses: 10500, profit: 26400 },
    { month: "Oct '25", revenue: 41200, expenses: 11800, profit: 29400 },
    { month: "Nov '25", revenue: 45800, expenses: 12400, profit: 33400 },
    { month: "Dec '25", revenue: 52000, expenses: 13200, profit: 38800 },
    { month: "Jan '26", revenue: 47300, expenses: 12800, profit: 34500 },
    { month: "Feb '26", revenue: 49800, expenses: 13500, profit: 36300 },
    { month: "Mar '26", revenue: 53200, expenses: 14200, profit: 39000 },
];

// ─── Customer Growth Data ──────────────────────────────────────
export const mockGrowthData: CustomerGrowthPoint[] = [
    { month: "Apr '25", new: 18, churned: 3, total: 890 },
    { month: "May '25", new: 24, churned: 2, total: 912 },
    { month: "Jun '25", new: 21, churned: 4, total: 929 },
    { month: "Jul '25", new: 30, churned: 3, total: 956 },
    { month: "Aug '25", new: 27, churned: 5, total: 978 },
    { month: "Sep '25", new: 35, churned: 4, total: 1009 },
    { month: "Oct '25", new: 42, churned: 6, total: 1045 },
    { month: "Nov '25", new: 38, churned: 3, total: 1080 },
    { month: "Dec '25", new: 55, churned: 7, total: 1128 },
    { month: "Jan '26", new: 44, churned: 8, total: 1164 },
    { month: "Feb '26", new: 48, churned: 5, total: 1207 },
    { month: "Mar '26", new: 47, churned: 4, total: 1250 },
];

// ─── KPI Metrics ───────────────────────────────────────────────
export const mockMetrics = {
    mrr: 53200,
    mrrGrowth: 6.8,
    arr: 638400,
    customers: 1250,
    customersGrowth: 3.9,
    newCustomers: 47,
    churnRate: 2.1,
    churnDelta: -0.3,
    arpu: 42.56,
    ltv: 2027,
    conversionRate: 18.4,
    nps: 72,
    activeCustomers: 1028,
    revenue30d: 53200,
    expenses30d: 14200,
    profit30d: 39000,
};
