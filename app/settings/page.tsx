"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ERPSettings } from "@/components/settings/ERPSettings";
import { GeneralSettings } from "@/components/settings/GeneralSettings";
import { motion } from "framer-motion";

export default function SettingsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Settings</h2>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Tabs defaultValue="erp" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="erp">ERP Integration</TabsTrigger>
                        <TabsTrigger value="general">General</TabsTrigger>
                    </TabsList>
                    <TabsContent value="erp" className="space-y-4">
                        <ERPSettings />
                    </TabsContent>
                    <TabsContent value="general" className="space-y-4">
                        <GeneralSettings />
                    </TabsContent>
                </Tabs>
            </motion.div>
        </div>
    );
}
