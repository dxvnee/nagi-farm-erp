import { api } from "@/lib/api";
import { BuyerResponse, CreateBuyerPayload, UpdateBuyerPayload } from "@/types/buyer";

export const buyerService = {
    async create(payload: CreateBuyerPayload): Promise<BuyerResponse> {
        const { data } = await api.post<BuyerResponse>("/buyer", payload);
        return data;
    },
    async getAll(): Promise<BuyerResponse[]> {
        const { data } = await api.get<BuyerResponse[]>("/buyer");
        return data;
    },
    async getById(id: string): Promise<BuyerResponse> {
        const { data } = await api.get<BuyerResponse>(`/buyer/${id}`);
        return data;
    },
    async update(id: string, payload: UpdateBuyerPayload): Promise<BuyerResponse> {
        const { data } = await api.put<BuyerResponse>(`/buyer/${id}`, payload);
        return data;
    },
    async delete(id: string): Promise<void> {
        await api.delete(`/buyer/${id}`);
    },
};