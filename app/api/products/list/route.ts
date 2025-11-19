import { NextResponse } from "next/server";

export async function GET() {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const products = [
        {
            id: "1",
            name: "Binboğa Süzme Çiçek Balı 850g",
            price: 329.90,
            image: "https://shop.binbogabal.com.tr/dummy-image-1.jpg",
            category: "Süzme Bal",
            stock: 145,
            sales: 1250,
            revenue: 412375.00,
            status: "In Stock"
        },
        {
            id: "2",
            name: "Binboğa Süzme Çam Balı 850g",
            price: 349.90,
            image: "https://shop.binbogabal.com.tr/dummy-image-2.jpg",
            category: "Süzme Bal",
            stock: 89,
            sales: 980,
            revenue: 342902.00,
            status: "In Stock"
        },
        {
            id: "3",
            name: "Binboğa Keven Kekik Balı 460g",
            price: 289.50,
            image: "https://shop.binbogabal.com.tr/dummy-image-3.jpg",
            category: "Gurme Bal",
            stock: 45,
            sales: 450,
            revenue: 130275.00,
            status: "Low Stock"
        },
        {
            id: "4",
            name: "Binboğa Lavanta Balı 460g",
            price: 310.00,
            image: "https://shop.binbogabal.com.tr/dummy-image-4.jpg",
            category: "Gurme Bal",
            stock: 12,
            sales: 320,
            revenue: 99200.00,
            status: "Critical Stock"
        },
        {
            id: "5",
            name: "Binboğa Petekli Çiçek Balı 500g",
            price: 245.00,
            image: "https://shop.binbogabal.com.tr/dummy-image-5.jpg",
            category: "Petek Bal",
            stock: 0,
            sales: 890,
            revenue: 218050.00,
            status: "Out of Stock"
        },
        {
            id: "6",
            name: "Binboğa Polen 100g",
            price: 185.00,
            image: "https://shop.binbogabal.com.tr/dummy-image-6.jpg",
            category: "Arı Ürünleri",
            stock: 250,
            sales: 150,
            revenue: 27750.00,
            status: "In Stock"
        },
        {
            id: "7",
            name: "Binboğa Propolis 20ml",
            price: 145.00,
            image: "https://shop.binbogabal.com.tr/dummy-image-7.jpg",
            category: "Arı Ürünleri",
            stock: 180,
            sales: 420,
            revenue: 60900.00,
            status: "In Stock"
        },
        {
            id: "8",
            name: "Binboğa Ham Bal 460g",
            price: 395.00,
            image: "https://shop.binbogabal.com.tr/dummy-image-8.jpg",
            category: "Ham Bal",
            stock: 65,
            sales: 210,
            revenue: 82950.00,
            status: "In Stock"
        },
    ];

    return NextResponse.json(products);
}
