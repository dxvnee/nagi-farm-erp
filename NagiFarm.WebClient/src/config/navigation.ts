import {
    LayoutDashboard,
    Sprout,
    ShoppingBag,
    Users,
    Wallet,
    Calculator,
    Trees,
    FileText,
    Settings,
    type LucideIcon,
} from "lucide-react";

export interface NavItem {
    label: string;
    href: string;
    icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
    { label: "Panen & Stok", href: "/panen", icon: Sprout },
    { label: "Penjualan", href: "/penjualan", icon: ShoppingBag },
    { label: "Pengeluaran", href: "/pengeluaran", icon: Wallet },
    { label: "BEP & Harga", href: "/harga", icon: Calculator },
    { label: "Pelanggan & Reseller", href: "/pelanggan", icon: Users },
    { label: "Kebun", href: "/orchard", icon: Trees },
    { label: "Laporan PDF", href: "/reports", icon: FileText },
    { label: "Pengaturan", href: "/settings", icon: Settings },
];