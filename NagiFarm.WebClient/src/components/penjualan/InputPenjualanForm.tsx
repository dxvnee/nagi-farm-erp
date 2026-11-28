"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import { GradeFruitInput, type GradeInputMap } from "@/components/ui/GradeFruitForm";
import {
    saluranOptions,
    statusBayarOptions,
    CreateSalePayload,
} from "@/types/sell";
import { GRADES, INITIAL_GRADES, type HarvestGrade } from "@/types/harvest";
import { useBuyers } from "@/hooks/useBuyers";
import { BuyerSelector } from "./BuyerSelector";

export type { CreateSalePayload };

interface InputPenjualanFormProps {
    onSubmit: (payload: CreateSalePayload) => Promise<void> | void;
    onCancel?: () => void;
}

export function InputPenjualanForm({ onSubmit, onCancel }: InputPenjualanFormProps) {
    const [tanggal, setTanggal] = useState(() => new Date().toLocaleDateString("en-CA"));
    const [pembeli, setPembeli] = useState("");
    const [grades, setGrades] = useState<GradeInputMap>(INITIAL_GRADES);
    const [saluran, setSaluran] = useState(saluranOptions[0]?.value ?? "Langsung");
    const [diskon, setDiskon] = useState("");
    const [ongkir, setOngkir] = useState("");
    const [statusBayar, setStatusBayar] = useState(statusBayarOptions[0]?.value ?? "Lunas");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { buyers, feedback, saveBuyer, deleteBuyer, isBuyerSaved } = useBuyers();

    const items = GRADES.map((grade) => ({
        grade,
        weightKg: parseFloat(grades[grade].berat) || 0,
        pricePerKg: parseFloat(grades[grade].extra) || 0,
    }));

    const totalBerat = items.reduce((sum, i) => sum + i.weightKg, 0);
    const subtotal = items.reduce((sum, i) => sum + i.weightKg * i.pricePerKg, 0);
    const totalTagihan = Math.max(0, subtotal - (parseFloat(diskon) || 0) + (parseFloat(ongkir) || 0));

    function handleGradeChange(g: HarvestGrade, field: "berat" | "extra", value: string) {
        setGrades((prev) => ({ ...prev, [g]: { ...prev[g], [field]: value } }));
        if (error) setError("");
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!pembeli.trim()) return setError("Nama pembeli wajib diisi.");
        if (totalBerat <= 0) return setError("Isi minimal satu berat buah yang dijual.");

        setLoading(true);
        setError("");
        try {
            await onSubmit({
                saleDate: tanggal,
                buyerName: pembeli.trim(),
                channel: saluran,
                paymentStatus: statusBayar,
                discount: parseFloat(diskon) || 0,
                shippingCost: parseFloat(ongkir) || 0,
                totalAmount: totalTagihan,
                items: items.filter((i) => i.weightKg > 0),
            });
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Terjadi kesalahan saat menyimpan penjualan.");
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
                <BuyerSelector
                    value={pembeli}
                    onChange={(name, defaultChannel) => {
                        setPembeli(name);
                        if (defaultChannel) {
                            setSaluran(defaultChannel);
                        }
                        if (error) setError("");
                    }}
                    buyers={buyers}
                    onSaveBuyer={(name) => saveBuyer(name, saluran)}
                    onDeleteBuyer={deleteBuyer}
                    isSaved={isBuyerSaved(pembeli)}
                    feedback={feedback}
                />
            </div>

            <GradeFruitInput
                value={grades}
                onChange={handleGradeChange}
                totalBerat={totalBerat}
                extraLabel="Harga / kg (Rp)"
                extraPlaceholder="22000"
            />

            {error && <p className="text-xs text-red-600">{error}</p>}

            <div className="grid grid-cols-2 gap-3">
                <InputField
                    id="diskon"
                    label="Diskon (Rp)"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={diskon}
                    onChange={(e) => setDiskon(e.target.value)}
                />
                <InputField
                    id="ongkir"
                    label="Ongkir (Rp)"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={ongkir}
                    onChange={(e) => setOngkir(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <SelectField
                    id="saluran"
                    label="Saluran"
                    value={saluran}
                    onChange={(e) => setSaluran(e.target.value)}
                    options={saluranOptions}
                />
                <SelectField
                    id="statusBayar"
                    label="Status bayar"
                    value={statusBayar}
                    onChange={(e) => setStatusBayar(e.target.value)}
                    options={statusBayarOptions}
                />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm">
                <span className="text-zinc-500">Total Tagihan</span>
                <span className="font-bold text-zinc-900">
                    {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        maximumFractionDigits: 0,
                    }).format(totalTagihan)}
                </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 cursor-pointer transition"
                    >
                        Batal
                    </button>
                )}
                <Button
                    type="submit"
                    loading={loading}
                    loadingText="Menyimpan..."
                    className="rounded-xl"
                >
                    Simpan penjualan
                </Button>
            </div>
        </form>
    );
}
