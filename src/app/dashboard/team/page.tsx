"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockTeam } from "@/lib/mock-data";
import { getInitials, formatDate } from "@/lib/utils";
import { Shield, Mail, MoreHorizontal, UserPlus, ShieldCheck, User } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const roleConfig = {
    owner: { label: "Owner", icon: ShieldCheck, class: "bg-primary/15 text-primary border-primary/20" },
    admin: { label: "Admin", icon: Shield, class: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
    member: { label: "Member", icon: User, class: "bg-muted text-muted-foreground border-border" },
    viewer: { label: "Viewer", icon: Mail, class: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/20" },
};

export default function TeamPage() {
    return (
        <DashboardLayout title="Team Management" subtitle="Manage your team members and their access roles.">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h2 className="text-sm font-semibold text-foreground">Active Members</h2>
                    <p className="text-xs text-muted-foreground">{mockTeam.length} people have access to this workspace</p>
                </div>
                <Button size="sm" onClick={() => toast.info("Invite modal coming soon")}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Invite Member
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockTeam.map((member) => {
                    const cfg = roleConfig[member.role];
                    const StatusIcon = cfg.icon;

                    return (
                        <Card key={member.id} className="group hover:shadow-md transition-all duration-200">
                            <CardContent className="p-5">
                                <div className="flex justify-between items-start mb-4">
                                    <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                            {getInitials(member.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger render={
                                            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        } />
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => toast.info("Edit role...")}>Change role</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => toast.error("Remove member...")}>Remove from team</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>

                                <div className="space-y-1 mb-4">
                                    <h3 className="font-bold text-foreground truncate">{member.name}</h3>
                                    <p className="text-sm text-muted-foreground truncate">{member.email}</p>
                                </div>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
                                    <Badge variant="outline" className={cn("text-[10px] font-bold h-6", cfg.class)}>
                                        <StatusIcon className="w-3 h-3 mr-1.5" />
                                        {cfg.label}
                                    </Badge>
                                    <span className="text-[10px] text-muted-foreground">Joined {formatDate(member.joinedAt)}</span>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </DashboardLayout>
    );
}
