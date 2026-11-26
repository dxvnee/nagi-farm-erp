import type { HarvestGrade } from "./harvest";

export const saluranOptions = [
    { label: "Langsung", value: "Langsung" },
    { label: "Mall", value: "Mall" },
    { label: "Reseller", value: "Reseller" },
    { label: "Online", value: "Online" },
];

export const statusBayarOptions = [
    { label: "Hutang (tempo 30 hari)", value: "Hutang (tempo 30 hari)" },
    { label: "Lunas", value: "Lunas" },
    { label: "Cicilan", value: "Cicilan" },
];

export interface Buyer {
    id: string;
    name: string;
    defaultChannel?: string;
    phone?: string;
}

export const DEFAULT_BUYERS: Buyer[] = [
    { id: "buy-1", name: "Bu Maria", defaultChannel: "Langsung" },
    { id: "buy-2", name: "Toko Segar", defaultChannel: "Mall" },
    { id: "buy-3", name: "Rini", defaultChannel: "Reseller" },
    { id: "buy-4", name: "Pak Yohanes", defaultChannel: "Langsung" },
];

export interface CreateSalePayload {
    saleDate: string;
    buyerName: string;
    channel: string;
    paymentStatus: string;
    discount: number;
    shippingCost: number;
    totalAmount: number;
    items: { grade: HarvestGrade; weightKg: number; pricePerKg: number }[];
}
