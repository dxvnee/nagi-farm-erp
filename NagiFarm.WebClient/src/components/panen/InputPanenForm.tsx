"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import { CreateHarvestPayload, DEFAULT_BLOK, GRADES, HarvestGrade, INITIAL_GRADES } from "@/types/harvest";
import { GradeFruitInput, GradeInputMap } from "../ui/GradeFruitForm";

interface InputPanenFormProps {
    onSubmit: (payload: CreateHarvestPayload) => Promise<void> | void;
    onCancel?: () => void;
    blokOptions?: { label: string; value: string }[];
}

export function InputPanenForm({
    onSubmit,
    onCancel,
    blokOptions = DEFAULT_BLOK,
}: InputPanenFormProps) {

    const [tanggal, setTanggal] = useState(() => new Date().toLocaleDateString("en-CA"));
    const [blok, setBlok] = useState("");
    const [grades, setGrades] = useState<GradeInputMap>(INITIAL_GRADES);

    const items = GRADES.map((grade) => ({
        grade,
        weightKg: parseFloat(grades[grade].berat) || 0,
        fruitCount: parseInt(grades[grade].extra, 10) || 0,
    }));
    const [catatan, setCatatan] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const totalBerat = items.reduce((sum, item) => sum + item.weightKg, 0);

    function handleGradeChange(g: HarvestGrade, field: "berat" | "extra", value: string) {
        setGrades((prev) => ({ ...prev, [g]: { ...prev[g], [field]: value } }));
        if (error) setError("");
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (totalBerat <= 0) return setError("Isi minimal satu berat panen.");

        setLoading(true);
        setError("");
        try {
            await onSubmit({
                harvestDate: tanggal,
                blockId: blok || null,
                notes: catatan.trim() || null,
                items,
            });
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Terjadi kesalahan saat menyimpan data panen.");
            }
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

            <GradeFruitInput
                value={grades}
                onChange={handleGradeChange}
                totalBerat={totalBerat}
                extraLabel="Buah"
                extraPlaceholder="0"
            />

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

            <InputField
                id="catatan"
                label="Catatan"
                placeholder="Opsional (mis. cuaca, kondisi buah)"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
            />

            <div className="flex items-center justify-end gap-2 pt-2">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 cursor-pointer transition"
                    >
                        Batal
                    </button>
                )}
                <Button type="submit" loading={loading} loadingText="Menyimpan..." className="rounded-xl">
                    Simpan panen
                </Button>
            </div>
        </form>
    );
}
