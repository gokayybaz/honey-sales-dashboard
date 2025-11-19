"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, TrendingUp, DollarSign } from "lucide-react";

interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    stock: number;
    sales: number;
    revenue: number;
    status: string;
}

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const getStatusColor = (status: string) => {
        switch (status) {
            case "In Stock": return "bg-green-500/10 text-green-500 hover:bg-green-500/20";
            case "Low Stock": return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20";
            case "Critical Stock": return "bg-orange-500/10 text-orange-500 hover:bg-orange-500/20";
            case "Out of Stock": return "bg-red-500/10 text-red-500 hover:bg-red-500/20";
            default: return "bg-primary/10 text-primary";
        }
    };

    return (
        <Card className="overflow-hidden border-primary/10 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className={getStatusColor(product.status)}>
                        {product.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{product.category}</span>
                </div>
                <CardTitle className="text-lg line-clamp-2 h-14">{product.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Package className="h-3 w-3" /> Stock
                        </p>
                        <p className="text-lg font-bold">{product.stock}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" /> Sales
                        </p>
                        <p className="text-lg font-bold">{product.sales}</p>
                    </div>
                </div>
                <div className="pt-4 border-t border-border">
                    <div className="flex justify-between items-center">
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" /> Total Revenue
                        </p>
                        <p className="text-xl font-bold text-primary">
                            {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(product.revenue)}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
