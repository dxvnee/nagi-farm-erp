"use client";

import { FormEvent, useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import { ExpenseCalculator } from "./ExpenseCalculator";
import { ExpenseReceiptField } from "./ExpenseReceiptField";
import {
    CostType,
    Expense,
    UpdateExpensePayload,
    jenisBiayaOptions,
    kategoriPengeluaranOptions,
    metodeBayarPengeluaranOptions,
} from "@/types/expense";
import {
    buildCreateExpensePayload,
    calculateExpenseTotal,
    validateExpenseForm,
} from "@/rules/expenseRules";

interface ExpenseDetailFormProps {
    expense: Expense;
    saving: boolean;
    onSave: (payload: UpdateExpensePayload) => Promise<boolean>;
    onCancel: () => void;
}

function toDateInputValue(rawDate: string): string {
    if (!rawDate) return new Date().toLocaleDateString("en-CA");
    return rawDate.slice(0, 10);
}

export function ExpenseDetailForm({
    expense,
    saving,
    onSave,
    onCancel,
}: ExpenseDetailFormProps) {
    const [tanggal, setTanggal] = useState(() => toDateInputValue(expense.expenseDate));
    const [kategori, setKategori] = useState(expense.category);
    const [jenisBiaya, setJenisBiaya] = useState<CostType>(
        expense.costType === "Fixed" ? "Fixed" : "Variable"
    );
    const [metodeBayar, setMetodeBayar] = useState(expense.paymentMethod);
    const [keterangan, setKeterangan] = useState(expense.description);
    const [kuantitas, setKuantitas] = useState(String(expense.quantity ?? 1));
    const [satuan, setSatuan] = useState(expense.unit || "unit");
    const [hargaSatuan, setHargaSatuan] = useState(String(expense.unitPrice ?? expense.amount));
    const [catatan, setCatatan] = useState(expense.notes ?? "");
    const [receiptFile, setReceiptFile] = useState<File | null>(null);
    const [error, setError] = useState("");

    const totalAmount = calculateExpenseTotal(kuantitas, hargaSatuan);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        const validationError = validateExpenseForm({
            expenseDate: tanggal,
            category: kategori,
            costType: jenisBiaya,
            paymentMethod: metodeBayar,
            description: keterangan,
            quantityInput: kuantitas,
            unit: satuan,
            unitPriceInput: hargaSatuan,
            notes: catatan,
            receiptFile,
        });

        if (validationError) {
            setError(validationError);
            return;
        }

        setError("");
        const payload = buildCreateExpensePayload({
            expenseDate: tanggal,
            category: kategori,
            costType: jenisBiaya,
            paymentMethod: metodeBayar,
            description: keterangan,
            quantityInput: kuantitas,
            unit: satuan,
            unitPriceInput: hargaSatuan,
            notes: catatan,
            receiptFile,
        });

        await onSave(payload);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <InputField
                    id="edit-tanggal"
                    label="Tanggal"
                    type="date"
                    value={tanggal}
                    onChange={(e) => {
                        setTanggal(e.target.value);
                        if (error) setError("");
                    }}
                    required
                />
                <SelectField
                    id="edit-kategori"
                    label="Kategori"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    options={kategoriPengeluaranOptions}
                />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <SelectField
                    id="edit-jenisBiaya"
                    label="Jenis biaya"
                    value={jenisBiaya}
                    onChange={(e) => setJenisBiaya(e.target.value as CostType)}
                    options={jenisBiayaOptions}
                />
                <SelectField
                    id="edit-metodeBayar"
                    label="Metode bayar"
                    value={metodeBayar}
                    onChange={(e) => setMetodeBayar(e.target.value)}
                    options={metodeBayarPengeluaranOptions}
                />
            </div>

            <InputField
                id="edit-keterangan"
                label="Keterangan Pengeluaran"
                value={keterangan}
                onChange={(e) => {
                    setKeterangan(e.target.value);
                    if (error) setError("");
                }}
                required
            />

            <ExpenseCalculator
                quantity={kuantitas}
                onQuantityChange={(val) => {
                    setKuantitas(val);
                    if (error) setError("");
                }}
                unit={satuan}
                onUnitChange={setSatuan}
                unitPrice={hargaSatuan}
                onUnitPriceChange={(val) => {
                    setHargaSatuan(val);
                    if (error) setError("");
                }}
                subtotal={totalAmount}
            />

            <InputField
                id="edit-catatan"
                label="Catatan tambahan (opsional)"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
            />

            <ExpenseReceiptField file={receiptFile} onChange={setReceiptFile} />

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm">
                <span className="text-xs text-zinc-500">Total Setelah Perubahan</span>
                <span className="text-base font-bold text-zinc-900">
                    {new Intl.NumberFormat("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        maximumFractionDigits: 0,
                    }).format(totalAmount)}
                </span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={saving}
                    className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition cursor-pointer disabled:opacity-50"
                >
                    Batal
                </button>
                <Button
                    type="submit"
                    loading={saving}
                    loadingText="Menyimpan..."
                    className="rounded-xl"
                >
                    Simpan perubahan
                </Button>
            </div>
        </form>
    );
}