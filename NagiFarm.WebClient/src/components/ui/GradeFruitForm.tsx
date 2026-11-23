"use client";

import { GRADES, type HarvestGrade } from "@/types/harvest";

export type GradeInputMap = Record<HarvestGrade, { berat: string; extra: string }>;

interface GradeFruitInputProps {
    value: GradeInputMap;
    onChange: (grade: HarvestGrade, field: "berat" | "extra", val: string) => void;
    totalBerat: number;
    extraLabel?: string;
    extraPlaceholder?: string;
}

export function GradeFruitInput({
    value,
    onChange,
    totalBerat,
    extraLabel = "Buah (ops.)",
    extraPlaceholder = "0",
}: GradeFruitInputProps) {
    const inputCls =
        "rounded-lg border border-zinc-200 px-2.5 py-1.5 text-sm text-black outline-none focus:border-nagi-magenta";

    return (
        <div className="space-y-2 rounded-xl border border-zinc-200 p-3">
            <div className="grid grid-cols-12 gap-2 text-xs font-medium text-zinc-500">
                <span className="col-span-3">Grade</span>
                <span className="col-span-4">Berat (kg)</span>
                <span className="col-span-5">{extraLabel}</span>
            </div>

            {GRADES.map((g) => (
                <div key={g} className="grid grid-cols-12 items-center gap-2">
                    <span className="col-span-3 text-sm font-medium text-zinc-800">
                        Grade {g}
                    </span>
                    <input
                        type="number"
                        step="0.1"
                        min="0"
                        placeholder="0"
                        value={value[g].berat}
                        onChange={(e) => onChange(g, "berat", e.target.value)}
                        className={`col-span-4 ${inputCls}`}
                    />
                    <input
                        type="number"
                        min="0"
                        placeholder={extraPlaceholder}
                        value={value[g].extra}
                        onChange={(e) => onChange(g, "extra", e.target.value)}
                        className={`col-span-5 ${inputCls}`}
                    />
                </div>
            ))}

            <div className="flex justify-between border-t border-zinc-100 pt-2 text-xs font-semibold text-zinc-900">
                <span className="text-zinc-500">Total Berat</span>
                <span>
                    {totalBerat.toLocaleString("id-ID", { maximumFractionDigits: 2 })} kg
                </span>
            </div>
        </div>
    );
}