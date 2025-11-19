"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { Check, Save } from "lucide-react";

export function ERPSettings() {
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }, 1000);
    };

    return (
        <Card className="border-primary/10 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>ERP Integration</CardTitle>
                <CardDescription>
                    Configure your connection to the external ERP system for inventory and sales synchronization.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="erp-url">ERP API Endpoint</Label>
                    <Input id="erp-url" placeholder="https://api.erp-system.com/v1" defaultValue="https://api.binboga-erp.com/v1" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="api-key">API Key</Label>
                        <Input id="api-key" type="password" placeholder="••••••••••••••••" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="client-id">Client ID</Label>
                        <Input id="client-id" placeholder="client_123456789" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="sync-interval">Sync Interval (Minutes)</Label>
                    <Input id="sync-interval" type="number" defaultValue="15" />
                </div>
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button onClick={handleSave} disabled={loading} className="w-full sm:w-auto gap-2">
                    {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                    {saved ? "Saved" : loading ? "Saving..." : "Save Configuration"}
                </Button>
            </CardFooter>
        </Card>
    );
}
