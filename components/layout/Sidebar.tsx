"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingBag, Package, Settings, Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
    color: "text-sky-500",
  },
  {
    label: "Sales",
    icon: ShoppingBag,
    href: "/sales",
    color: "text-violet-500",
  },
  {
    label: "Products",
    icon: Package,
    href: "/products",
    color: "text-pink-700",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
    color: "text-gray-500",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="space-y-4 py-4 flex flex-col h-full bg-secondary/30 text-secondary-foreground border-r border-border">
      <div className="px-3 py-2 flex-1">
        <Link href="/" className="flex flex-col items-center pl-3 mb-14">
          <div className="relative  mr-4">
            <Image src="https://binbogabal.com.tr/assets/imgs/logo/logo.ico" alt="Logo" width={150} height={150} />
          </div>
          {/* <h1 className="text-2xl font-bold text-primary text-center">
            Satış Yönetim Ekranı
          </h1> */}
        </Link>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-primary/10 rounded-lg transition",
                pathname === route.href ? "text-primary bg-primary/10" : "text-muted-foreground"
              )}
            >
              <div className="flex items-center flex-1">
                <route.icon className={cn("h-5 w-5 mr-3", route.color)} />
                {route.label}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
