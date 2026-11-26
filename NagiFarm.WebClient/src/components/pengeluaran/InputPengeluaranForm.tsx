"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { Paperclip, FileText } from "lucide-react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import {
    CostType,
    CreateExpensePayload,
    ExpenseTemplate,
    jenisBiayaOptions,
    kategoriPengeluaranOptions,
    metodeBayarPengeluaranOptions,
} from "@/types/expense";
import { useExpenseTemplates } from "@/hooks/useExpenseTemplates";
import { ExpenseTemplateSelector } from "./ExpenseTemplateSelector";
import { ExpenseCalculator } from "./ExpenseCalculator";

export interface InputPengeluaranFormProps {
    onSubmit: (payload: CreateExpensePayload) => Promise<void> | void;
    onCancel?: () => void;
    title?: string;
    initialCategory?: string;
    initialCostType?: CostType;
    initialTemplates?: ExpenseTemplate[];
    onSaveTemplate?: (template: ExpenseTemplate) => void;
}

export function InputPengeluaranForm({
    onSubmit,
    onCancel,
    title,
    initialCategory,
    initialCostType,
    initialTemplates,
    onSaveTemplate,
}: InputPengeluaranFormProps) {
    const [tanggal, setTanggal] = useState(() => new Date().toLocaleDateString("en-CA"));
    const [kategori, setKategori] = useState(
        initialCategory ?? kategoriPengeluaranOptions[0]?.value ?? "Pupuk"
    );
    const [jenisBiaya, setJenisBiaya] = useState<CostType>(
        initialCostType ?? "Variable"
    );
    const [metodeBayar, setMetodeBayar] = useState(
        metodeBayarPengeluaranOptions[0]?.value ?? "Kas / Tunai"
    );
    const [keterangan, setKeterangan] = useState("");
    const [kuantitas, setKuantitas] = useState("1");
    const [satuan, setSatuan] = useState("unit");
    const [hargaSatuan, setHargaSatuan] = useState("");
    const [catatan, setCatatan] = useState("");
    const [receiptFile, setReceiptFile] = useState<File | null>(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        templates,
        selectedTemplateId,
        feedback,
        setSelectedTemplateId,
        applyTemplate,
        saveTemplate,
        deleteTemplate,
    } = useExpenseTemplates(initialTemplates);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const parsedQty = parseFloat(kuantitas) || 0;
    const parsedUnitPrice = parseFloat(hargaSatuan) || 0;
    const totalAmount = Math.max(0, parsedQty * parsedUnitPrice);

    function handleSelectTemplate(id: string) {
        if (!id) {
            setSelectedTemplateId("");
            return;
        }

        const tpl = applyTemplate(id);
        if (tpl) {
            setKeterangan(tpl.description);
            setKategori(tpl.category);
            setJenisBiaya(tpl.costType);
            setHargaSatuan(tpl.unitPrice.toString());
            setSatuan(tpl.unit || "unit");
            if (!kuantitas || kuantitas === "0") {
                setKuantitas("1");
            }
            if (error) setError("");
        }
    }

    function handleSaveCurrentAsTemplate() {
        const trimmedKeterangan = keterangan.trim();
        if (!trimmedKeterangan) {
            setError("Isi nama keterangan terlebih dahulu untuk menyimpan sebagai template.");
            return;
        }

        const newTemplate = saveTemplate({
            description: trimmedKeterangan,
            category: kategori,
            costType: jenisBiaya,
            unitPrice: parsedUnitPrice,
            unit: satuan.trim() || "unit",
        });

        onSaveTemplate?.(newTemplate);
        if (error) setError("");
    }

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            setReceiptFile(file);
            if (error) setError("");
        }
    }

    function handleRemoveFile() {
        setReceiptFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (!tanggal) {
            return setError("Tanggal pengeluaran wajib diisi.");
        }
        if (!keterangan.trim()) {
            return setError("Keterangan pengeluaran wajib diisi.");
        }
        if (parsedQty <= 0) {
            return setError("Kuantitas pengeluaran harus lebih besar dari 0.");
        }
        if (parsedUnitPrice <= 0) {
            return setError("Harga satuan harus lebih besar dari 0.");
        }
        if (totalAmount <= 0) {
            return setError("Total nominal pengeluaran harus lebih besar dari 0.");
        }

        setLoading(true);
        setError("");

        try {
            await onSubmit({
                expenseDate: tanggal,
                category: kategori,
                costType: jenisBiaya,
                paymentMethod: metodeBayar,
                description: keterangan.trim(),
                quantity: parsedQty,
                unit: satuan.trim() || "unit",
                unitPrice: parsedUnitPrice,
                amount: totalAmount,
                receiptFile,
                notes: catatan.trim() || undefined,
            });
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Terjadi kesalahan saat menyimpan pengeluaran.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-4">
            {title && (
                <h3 className="text-base font-bold text-zinc-900">
                    {title}
                </h3>
            )}

            <ExpenseTemplateSelector
                templates={templates}
                selectedTemplateId={selectedTemplateId}
                feedback={feedback}
                onSelect={handleSelectTemplate}
                onDelete={deleteTemplate}
            />

            <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InputField
                        id="tanggal"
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
                        id="kategori"
                        label="Kategori"
                        value={kategori}
                        onChange={(e) => {
                            setKategori(e.target.value);
                            setSelectedTemplateId("");
                        }}
                        options={kategoriPengeluaranOptions}
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <SelectField
                        id="jenisBiaya"
                        label="Jenis biaya"
                        value={jenisBiaya}
                        onChange={(e) => {
                            setJenisBiaya(e.target.value as CostType);
                            setSelectedTemplateId("");
                        }}
                        options={jenisBiayaOptions}
                    />
                    <SelectField
                        id="metodeBayar"
                        label="Metode bayar"
                        value={metodeBayar}
                        onChange={(e) => setMetodeBayar(e.target.value)}
                        options={metodeBayarPengeluaranOptions}
                    />
                </div>

                <InputField
                    id="keterangan"
                    label="Keterangan Pengeluaran"
                    placeholder="Contoh: Pupuk NPK 50 kg, Gaji 2 pekerja kebun"
                    value={keterangan}
                    onChange={(e) => {
                        setKeterangan(e.target.value);
                        setSelectedTemplateId("");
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
                        setSelectedTemplateId("");
                        if (error) setError("");
                    }}
                    subtotal={totalAmount}
                    canSaveTemplate={Boolean(keterangan.trim())}
                    onSaveAsTemplate={handleSaveCurrentAsTemplate}
                />

                <InputField
                    id="catatan"
                    label="Catatan tambahan (opsional)"
                    placeholder="Keterangan transaksi, nomor nota, atau info vendor"
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                />

                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-zinc-700">
                        Lampiran Nota / Kwitansi
                    </label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        onChange={handleFileChange}
                    />

                    {!receiptFile ? (
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/50 py-2.5 text-xs font-semibold text-zinc-600 transition hover:border-nagi-magenta hover:bg-nagi-magenta-50/20 hover:text-nagi-magenta cursor-pointer"
                        >
                            <Paperclip className="h-3.5 w-3.5" />
                            <span>Lampirkan foto nota / file kwitansi</span>
                        </button>
                    ) : (
                        <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs">
                            <div className="flex items-center gap-2 truncate text-zinc-700">
                                <FileText className="h-4 w-4 shrink-0 text-nagi-magenta" />
                                <span className="truncate font-medium">{receiptFile.name}</span>
                                <span className="text-zinc-400 shrink-0">
                                    ({(receiptFile.size / 1024).toFixed(0)} KB)
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="ml-2 text-xs font-medium text-red-500 hover:text-red-700 cursor-pointer shrink-0"
                            >
                                Hapus
                            </button>
                        </div>
                    )}
                </div>

                {error && <p className="text-xs font-medium text-red-600">{error}</p>}

                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm">
                    <div className="flex flex-col">
                        <span className="text-xs text-zinc-500">Total Pengeluaran</span>
                        <span className="text-[11px] font-medium text-zinc-400">
                            {jenisBiaya} Cost &bull; {kategori}
                        </span>
                    </div>
                    <span className="text-base font-bold text-zinc-900">
                        {new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            maximumFractionDigits: 0,
                        }).format(totalAmount)}
                    </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition cursor-pointer"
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
                        Simpan pengeluaran
                    </Button>
                </div>
            </form>
        </div>
    );
}
