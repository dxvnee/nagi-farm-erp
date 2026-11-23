import { GradeInputMap } from "@/components/ui/GradeFruitForm";

export type HarvestGrade = "A" | "B" | "C";

export interface HarvestGradeItem {
    grade: HarvestGrade;
    weightKg: number;
    fruitCount: number;
}

export interface CreateHarvestPayload {
    harvestDate: string;
    blockId: string | null;
    notes: string | null;
    items: HarvestGradeItem[];
}

export const GRADES: HarvestGrade[] = ["A", "B", "C"];
export const DEFAULT_BLOK = [
    { label: "Semua / Campuran", value: "" },
    { label: "Blok A (Pohon Dewasa)", value: "blok-a" },
    { label: "Blok B (Pohon Muda)", value: "blok-b" },
];

export const INITIAL_GRADES: GradeInputMap = {
    A: { berat: "", extra: "" },
    B: { berat: "", extra: "" },
    C: { berat: "", extra: "" },
};