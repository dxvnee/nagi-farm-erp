
import { api } from "@/lib/api";
import type { CreateHarvestPayload, HarvestResponse } from "@/types/harvest";

export const harvestService = {
    async create(payload: CreateHarvestPayload): Promise<HarvestResponse> {
        const { data } = await api.post<HarvestResponse>("/panen", payload);
        return data;
    },
    async getAll(): Promise<HarvestResponse[]> {
        const { data } = await api.get<HarvestResponse[]>("/panen");
        return data;
    },
    async getById(id: string): Promise<HarvestResponse> {
        const { data } = await api.get<HarvestResponse>(`/panen/${id}`);
        return data;
    },
};