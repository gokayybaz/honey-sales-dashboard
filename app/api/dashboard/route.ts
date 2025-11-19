import { NextResponse } from "next/server";

export async function GET() {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
        stats: [
            {
                title: "Total Revenue",
                value: "$45,231.89",
                description: "+20.1% from last month",
                icon: "DollarSign",
            },
            {
                title: "Subscriptions",
                value: "+2350",
                description: "+180.1% from last month",
                icon: "Users",
            },
            {
                title: "Sales",
                value: "+12,234",
                description: "+19% from last month",
                icon: "CreditCard",
            },
            {
                title: "Active Now",
                value: "+573",
                description: "+201 since last hour",
                icon: "Activity",
            },
        ],
        salesData: [
            { name: "Jan", total: 2400 },
            { name: "Feb", total: 1398 },
            { name: "Mar", total: 9800 },
            { name: "Apr", total: 3908 },
            { name: "May", total: 4800 },
            { name: "Jun", total: 3800 },
            { name: "Jul", total: 4300 },
        ],
        recentSales: [
            {
                name: "Olivia Martin",
                email: "olivia.martin@email.com",
                amount: "+$1,999.00",
                avatar: "/avatars/01.png",
                initials: "OM",
            },
            {
                name: "Jackson Lee",
                email: "jackson.lee@email.com",
                amount: "+$39.00",
                avatar: "/avatars/02.png",
                initials: "JL",
            },
            {
                name: "Isabella Nguyen",
                email: "isabella.nguyen@email.com",
                amount: "+$299.00",
                avatar: "/avatars/03.png",
                initials: "IN",
            },
            {
                name: "William Kim",
                email: "will@email.com",
                amount: "+$99.00",
                avatar: "/avatars/04.png",
                initials: "WK",
            },
            {
                name: "Sofia Davis",
                email: "sofia.davis@email.com",
                amount: "+$39.00",
                avatar: "/avatars/05.png",
                initials: "SD",
            },
        ],
    });
}
