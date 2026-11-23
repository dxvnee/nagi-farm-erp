"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import { CreateHarvestPayload, DEFAULT_BLOK, GRADES, HarvestGrade } from "@/types/harvest";

interface InputPanenFormProps {
    onSubmit: (payload: CreateHarvestPayload) => Promise<void> | void;
    blokOptions?: { label: string; value: string }[];
}

export function InputPanenForm({
    onSubmit,
    blokOptions = DEFAULT_BLOK,
}: InputPanenFormProps) {
    const [tanggal, setTanggal] = useState(() => new Date().toLocaleDateString("en-CA"));
    const [blok, setBlok] = useState("");
    const [grades, setGrades] = useState<Record<HarvestGrade, { berat: string; buah: string }>>({
        A: { berat: "", buah: "" },
        B: { berat: "", buah: "" },
        C: { berat: "", buah: "" },
    });
    const [catatan, setCatatan] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const items = GRADES.map((grade) => ({
        grade,
        weightKg: parseFloat(grades[grade].berat) || 0,
        fruitCount: parseInt(grades[grade].buah, 10) || 0,
    }));
    const totalBerat = items.reduce((sum, item) => sum + item.weightKg, 0);

    function handleGradeChange(g: HarvestGrade, field: "berat" | "buah", value: string) {
        setGrades((prev) => ({ ...prev, [g]: { ...prev[g], [field]: value } }));
        if (error) setError("");
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (totalBerat <= 0) return setError("Isi minimal satu berat panen.");

        setLoading(true);
        try {
            await onSubmit({
                harvestDate: tanggal,
                blockId: blok || null,
                notes: catatan.trim() || null,
                items,
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <InputField
                    id="tanggal"
                    label="Tanggal"
                    type="date"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    required
                />
                <SelectField
                    id="blok"
                    label="Blok kebun (opsional)"
                    value={blok}
                    onChange={(e) => setBlok(e.target.value)}
                    options={blokOptions}
                />
            </div>

            <div className="space-y-2 rounded-xl border border-zinc-200 p-3">
                <div className="grid grid-cols-12 gap-2 text-xs font-medium text-zinc-500">
                    <span className="col-span-3">Grade</span>
                    <span className="col-span-5">Berat (kg)</span>
                    <span className="col-span-4">Buah (ops.)</span>
                </div>

                {GRADES.map((g) => (
                    <div key={g} className="grid grid-cols-12 items-center gap-2">
                        <span className="col-span-3 text-sm font-medium text-zinc-800">Grade {g}</span>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            placeholder="0"
                            value={grades[g].berat}
                            onChange={(e) => handleGradeChange(g, "berat", e.target.value)}
                            className="col-span-5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-sm outline-none focus:border-nagi-magenta"
                        />
                        <input
                            type="number"
                            min="0"
                            placeholder="0"
                            value={grades[g].buah}
                            onChange={(e) => handleGradeChange(g, "buah", e.target.value)}
                            className="col-span-4 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-sm outline-none focus:border-nagi-magenta"
                        />
                    </div>
                ))}

                <div className="flex justify-between border-t border-zinc-100 pt-2 text-xs font-semibold text-zinc-900">
                    <span className="text-zinc-500">Total</span>
                    <span>{totalBerat.toLocaleString("id-ID", { maximumFractionDigits: 2 })} kg</span>
                </div>
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            <InputField
                id="catatan"
                label="Catatan"
                placeholder="Opsional (mis. cuaca, kondisi buah)"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
            />

            <div className="flex items-center justify-end gap-2 pt-2">

                <Button type="submit" loading={loading} loadingText="Menyimpan..." className="rounded-xl">
                    Simpan panen
                </Button>
            </div>
        </form>
    );
}