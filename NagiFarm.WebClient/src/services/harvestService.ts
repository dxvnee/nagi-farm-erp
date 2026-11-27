import { apiFetch } from "@/lib/api";
import { CreateHarvestPayload } from "@/types/harvest";

export interface HarvestItemResponse {
    id: string;
    grade: string;
    weightKg: number;
    fruitCount: number;
}

export interface HarvestResponse {
    id: string;
    harvestDate: string;
    blockId: string | null;
    notes: string | null;
    totalWeightKg: number;
    totalFruitCount: number;
    createdAt: string;
    items: HarvestItemResponse[];
}

export const harvestService = {
    create(payload: CreateHarvestPayload) {
        return apiFetch<HarvestResponse>("/panen", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },
    getAll() {
        return apiFetch<HarvestResponse[]>("/panen");
    },
    getById(id: string) {
        return apiFetch<HarvestResponse>(`/panen/${id}`);
    },
};
