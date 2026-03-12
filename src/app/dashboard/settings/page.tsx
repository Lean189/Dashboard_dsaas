"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import {
    Building,
    User,
    Bell,
    Shield,
    CreditCard,
    Mail,
    Globe,
    Github,
    Save
} from "lucide-react";

export default function SettingsPage() {
    const handleSave = () => {
        toast.success("Settings saved successfully!");
    };

    return (
        <DashboardLayout title="Settings" subtitle="Manage your account and organization preferences.">
            <Tabs defaultValue="general" className="space-y-6">
                <TabsList className="bg-muted/60 p-1">
                    <TabsTrigger value="general" className="flex gap-2"><Building className="w-4 h-4" /> Organization</TabsTrigger>
                    <TabsTrigger value="profile" className="flex gap-2"><User className="w-4 h-4" /> Profile</TabsTrigger>
                    <TabsTrigger value="notifications" className="flex gap-2"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
                    <TabsTrigger value="billing" className="flex gap-2"><CreditCard className="w-4 h-4" /> Billing</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Organization Profile</CardTitle>
                            <CardDescription>Update your organization details and logo.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4 mb-4">
                                <Avatar className="h-16 w-16 border-2 border-border">
                                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">BF</AvatarFallback>
                                </Avatar>
                                <Button variant="outline" size="sm">Change Logo</Button>
                                <Button variant="ghost" size="sm" className="text-destructive">Remove</Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="org-name">Organization Name</Label>
                                    <Input id="org-name" defaultValue="BizFlow Inc." />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="org-slug">URL Slug</Label>
                                    <div className="flex items-center">
                                        <span className="bg-muted px-3 h-9 flex items-center border border-r-0 rounded-l-md text-xs text-muted-foreground">bizflow.app/</span>
                                        <Input id="org-slug" defaultValue="bizflow" className="rounded-l-none" />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="org-email">Support Email</Label>
                                <Input id="org-email" defaultValue="support@bizflow.app" />
                            </div>
                            <div className="pt-4 flex justify-end">
                                <Button onClick={handleSave} className="gap-2">
                                    <Save className="w-4 h-4" />
                                    Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="profile" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Personal Information</CardTitle>
                            <CardDescription>Update your personal details and how you appear to others.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="full-name">Full Name</Label>
                                    <Input id="full-name" defaultValue="Alex Morgan" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" defaultValue="alex@bizflow.app" disabled />
                                </div>
                            </div>
                            <Separator />
                            <div className="space-y-3">
                                <h4 className="text-sm font-semibold">Social Connections</h4>
                                <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
                                    <div className="flex items-center gap-3">
                                        <Github className="w-5 h-5" />
                                        <div>
                                            <p className="text-sm font-medium">GitHub</p>
                                            <p className="text-xs text-muted-foreground">Connected as @alexmorgan</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">Disconnect</Button>
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end">
                                <Button onClick={handleSave} className="gap-2">
                                    <Save className="w-4 h-4" />
                                    Save Settings
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Email Notifications</CardTitle>
                            <CardDescription>Choose what updates you want to receive via email.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                { title: "New customer alerts", desc: "Get notified when a new customer joins." },
                                { title: "Revenue reports", desc: "Weekly summary of your revenue and expenses." },
                                { title: "Team activity", desc: "Notifications about team member actions." },
                                { title: "Security alerts", desc: "Important updates about your account security." },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between py-2">
                                    <div className="space-y-0.5">
                                        <p className="text-sm font-medium">{item.title}</p>
                                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            ))}
                            <div className="pt-4 flex justify-end">
                                <Button onClick={handleSave} className="gap-2">
                                    <Save className="w-4 h-4" />
                                    Update Preferences
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="billing" className="space-y-4">
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-base">Current Plan: Pro</CardTitle>
                                    <CardDescription>Your plan renews on April 15, 2026.</CardDescription>
                                </div>
                                <Badge className="bg-primary text-primary-foreground border-0">ACTIVE</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex flex-col sm:flex-row gap-4 justify-between items-end sm:items-center">
                                <div className="space-y-1">
                                    <p className="text-2xl font-bold">$49/month</p>
                                    <p className="text-xs text-muted-foreground">Unlimited customers, team members, and advanced analytics.</p>
                                </div>
                                <Button variant="secondary" size="sm">Manage Subscription</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </DashboardLayout>
    );
}
