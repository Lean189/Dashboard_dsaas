import { createClient } from "@/lib/supabase/client";
import { mockCustomers, type Customer } from "@/lib/mock-data";

/**
 * DataService handles fetching data with a hybrid approach:
 * 1. Tries to fetch from Supabase if configured and available.
 * 2. Falls back to Mock Data if Supabase is not ready or query fails.
 * This ensures the portfolio project ALWAYS looks professional in Upwork.
 */
export const DataService = {
    async getCustomers(): Promise<Customer[]> {
        const supabase = createClient();

        // Check if env variables are likely missing or placeholder
        const isConfigured = 
            supabase !== null &&
            process.env.NEXT_PUBLIC_SUPABASE_URL &&
            !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

        interface DbCustomer {
            id: string;
            name: string;
            email?: string;
            company?: string;
            phone?: string;
            status: "active" | "inactive" | "prospect";
            revenue?: number | string;
            tags?: string[];
            avatar_url?: string;
            created_at: string;
            updated_at?: string;
        }

        if (!isConfigured) {
            console.warn("Supabase not configured. Using Mock Data.");
            return mockCustomers;
        }

        try {
            const { data, error } = await supabase
                .from("customers")
                .select("*")
                .order("created_at", { ascending: false });

            if (error || !data || data.length === 0) {
                console.info("Supabase connected but no data found (or error). Falling back to Mock Data.");
                return mockCustomers;
            }

            // Map Supabase DB fields to our frontend Customer interface if they differ
            return (data as DbCustomer[]).map((item) => ({
                id: item.id,
                name: item.name,
                email: item.email || "",
                company: item.company || "N/A",
                phone: item.phone || "",
                status: item.status,
                revenue: Number(item.revenue) || 0,
                tags: item.tags || [],
                joinedAt: item.created_at,
                lastActivity: item.updated_at || item.created_at,
                avatar: item.avatar_url,
            }));
        } catch (err) {
            console.error("Failed to fetch from Supabase:", err);
            return mockCustomers;
        }
    },

    async getMetrics() {
        // Similar logic can be applied to metrics, transactions, etc.
        // For now, we return mock metrics as they are often calculated from aggregates
        return (await import("@/lib/mock-data")).mockMetrics;
    }
};
