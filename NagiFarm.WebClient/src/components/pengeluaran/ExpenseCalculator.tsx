"use client";

import { BookmarkPlus, Calculator } from "lucide-react";
import { InputField } from "@/components/ui/InputField";

interface ExpenseCalculatorProps {
    quantity: string;
    onQuantityChange: (val: string) => void;
    unit: string;
    onUnitChange: (val: string) => void;
    unitPrice: string;
    onUnitPriceChange: (val: string) => void;
    subtotal: number;
    canSaveTemplate?: boolean;
    onSaveAsTemplate?: () => void;
}

export function ExpenseCalculator({
    quantity,
    onQuantityChange,
    unit,
    onUnitChange,
    unitPrice,
    onUnitPriceChange,
    subtotal,
    canSaveTemplate,
    onSaveAsTemplate,
}: ExpenseCalculatorProps) {
    const formattedSubtotal = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(subtotal);

    const parsedQty = parseFloat(quantity) || 0;
    const parsedUnitPrice = parseFloat(unitPrice) || 0;

    return (
        <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3">
            <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-zinc-700">
                    <Calculator className="h-3.5 w-3.5 text-nagi-magenta" />
                    Kuantitas & Harga Satuan
                </span>
                <span className="text-[11px] text-zinc-500">
                    Otomatis dikalikan ke nominal
                </span>
            </div>

            <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-4">
                    <InputField
                        id="kuantitas"
                        label="Kuantitas"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="1"
                        value={quantity}
                        onChange={(e) => onQuantityChange(e.target.value)}
                        required
                    />
                </div>
                <div className="col-span-3">
                    <InputField
                        id="satuan"
                        label="Satuan"
                        placeholder="sak, kg, trip"
                        value={unit}
                        onChange={(e) => onUnitChange(e.target.value)}
                    />
                </div>
                <div className="col-span-5">
                    <InputField
                        id="hargaSatuan"
                        label="Harga Satuan (Rp)"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        value={unitPrice}
                        onChange={(e) => onUnitPriceChange(e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-2 text-xs">
                <div className="flex items-center gap-1.5 text-zinc-600">
                    <span className="text-zinc-400">Hasil kali:</span>
                    <span className="font-medium text-zinc-700">
                        {parsedQty} {unit || "unit"} × Rp {parsedUnitPrice.toLocaleString("id-ID")}
                    </span>
                    <span className="font-bold text-nagi-magenta">
                        = {formattedSubtotal}
                    </span>
                </div>

                {onSaveAsTemplate && (
                    <button
                        type="button"
                        onClick={onSaveAsTemplate}
                        disabled={!canSaveTemplate}
                        title="Simpan keterangan, jenis biaya, kategori, dan harga satuan ini sebagai template"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-nagi-magenta/30 bg-white px-2.5 py-1 text-xs font-semibold text-nagi-magenta shadow-2xs transition hover:border-nagi-magenta hover:bg-nagi-magenta-50/40 active:scale-98 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                    >
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        <span>Simpan template</span>
                    </button>
                )}
            </div>
        </div>
    );
}
