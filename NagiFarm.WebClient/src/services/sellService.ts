import { apiFetch } from "@/lib/api";
import { CreateSalePayload } from "@/types/sell";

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

export const sellService = {
    create(payload: CreateSalePayload) {
        return apiFetch<SellResponse>("/sell", {
            method: "POST",
            body: JSON.stringify({
                sellDate: payload.saleDate,
                buyerName: payload.buyerName,
                buyerId: payload.buyerName,
                channel: payload.channel,
                status: payload.paymentStatus,
                discount: payload.discount,
                deliveryFee: payload.shippingCost,
                items: payload.items.map((i) => ({
                    grade: i.grade,
                    weightKg: i.weightKg,
                    pricePerKg: i.pricePerKg,
                })),
            }),
        });
    },
    getAll() {
        return apiFetch<SellResponse[]>("/sell");
    },
    getById(id: string) {
        return apiFetch<SellResponse>(`/sell/${id}`);
    },
};
