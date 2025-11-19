import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RecentSalesProps {
    data: {
        name: string;
        email: string;
        amount: string;
        avatar: string;
        initials: string;
    }[];
}

export function RecentSales({ data }: RecentSalesProps) {
    return (
        <Card className="col-span-3 border-primary/10 bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle>Recent Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-8">
                    {data.map((sale, index) => (
                        <div key={index} className="flex items-center">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={sale.avatar} alt="Avatar" />
                                <AvatarFallback>{sale.initials}</AvatarFallback>
                            </Avatar>
                            <div className="ml-4 space-y-1">
                                <p className="text-sm font-medium leading-none">{sale.name}</p>
                                <p className="text-sm text-muted-foreground">
                                    {sale.email}
                                </p>
                            </div>
                            <div className="ml-auto font-medium">{sale.amount}</div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
