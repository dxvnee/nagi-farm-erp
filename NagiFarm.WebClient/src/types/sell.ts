import type { HarvestGrade } from "./harvest";

export interface CreateSellPayload {
    saleDate: string;
    buyerName: string;
    channel: string;
    paymentStatus: string;
    discount: number;
    shippingCost: number;
    totalAmount: number;
    items: { grade: HarvestGrade; weightKg: number; pricePerKg: number }[];
}

export interface SellItemResponse {
    id: string;
    grade: string;
    weightKg: number;
    pricePerKg: number;
    totalPrice: number;
}

export interface SellResponse {
    id: string;
    buyerId: string;
    notes?: string;
    totalWeightKg: number;
    discount: number;
    deliveryFee: number;
    sellDate: string;
    channel: string;
    status: string;
    totalPrice: number;
    createdAt: string;
    items: SellItemResponse[];
}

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
