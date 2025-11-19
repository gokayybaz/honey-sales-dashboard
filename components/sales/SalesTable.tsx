"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Sale {
    id: string;
    amount: string;
    status: "Completed" | "Pending";
    email: string;
    date: string;
    customer: string;
}

interface SalesTableProps {
    data: Sale[];
}

export function SalesTable({ data }: SalesTableProps) {
    return (
        <Card className="border-primary/10 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>All Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">Invoice</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((sale) => (
                            <TableRow key={sale.id}>
                                <TableCell className="font-medium">{sale.id}</TableCell>
                                <TableCell>
                                    <Badge
                                        variant={sale.status === "Completed" ? "default" : "secondary"}
                                        className={sale.status === "Completed" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
                                    >
                                        {sale.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{sale.date}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium">{sale.customer}</span>
                                        <span className="text-xs text-muted-foreground">{sale.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">${sale.amount}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
