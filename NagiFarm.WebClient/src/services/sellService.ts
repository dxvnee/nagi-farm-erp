import { api } from "@/lib/api";
import type { CreateSellPayload, SellResponse } from "@/types/sell";

export const sellService = {
    async create(payload: CreateSellPayload): Promise<SellResponse> {
        const { data } = await api.post<SellResponse>("/sell", payload);
        return data;
    },
    async getAll(): Promise<SellResponse[]> {
        const { data } = await api.get<SellResponse[]>("/sell");
        return data;
    },
    async getById(id: string): Promise<SellResponse> {
        const { data } = await api.get<SellResponse>(`/sell/${id}`);
        return data;
    },
};