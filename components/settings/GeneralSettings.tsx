"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Moon, Sun, Bell, Mail } from "lucide-react";

export function GeneralSettings() {
    return (
        <div className="grid gap-6">
            <Card className="border-primary/10 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>
                        Customize the look and feel of the dashboard.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Sun className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="theme-mode">Light / Dark Mode</Label>
                            <Moon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <Switch id="theme-mode" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="animations">Enable Animations</Label>
                        <Switch id="animations" defaultChecked />
                    </div>
                </CardContent>
            </Card>

            <Card className="border-primary/10 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>
                        Manage how you receive alerts and reports.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="stock-alerts">Low Stock Alerts</Label>
                        </div>
                        <Switch id="stock-alerts" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <Label htmlFor="daily-report">Daily Email Report</Label>
                        </div>
                        <Switch id="daily-report" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
