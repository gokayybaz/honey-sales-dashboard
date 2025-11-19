import { NextResponse } from "next/server";

export async function GET() {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const sales = Array.from({ length: 50 }, (_, i) => ({
        id: `SALE-${1000 + i}`,
        amount: (Math.random() * 1000).toFixed(2),
        status: Math.random() > 0.2 ? "Completed" : "Pending",
        email: `user${i}@example.com`,
        date: new Date(Date.now() - Math.random() * 10000000000).toISOString().split("T")[0],
        customer: `Customer ${i + 1}`,
    }));

    return NextResponse.json(sales);
}
