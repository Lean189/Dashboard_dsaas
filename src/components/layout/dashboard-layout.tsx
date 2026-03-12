import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
}

export function DashboardLayout({ children, title = "Dashboard", subtitle }: DashboardLayoutProps) {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            <Sidebar />
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                <Header title={title} subtitle={subtitle} />
                <main className="flex-1 overflow-y-auto">
                    <div className="p-6 space-y-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
