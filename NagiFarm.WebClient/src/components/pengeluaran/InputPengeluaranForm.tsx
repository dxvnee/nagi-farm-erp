"use client";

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
import { useInputPengeluaranForm } from "@/hooks/useInputPengeluaranForm";
import { ExpenseTemplateSelector } from "./ExpenseTemplateSelector";
import { ExpenseCalculator } from "./ExpenseCalculator";
import { ExpenseReceiptField } from "./ExpenseReceiptField";

export interface InputPengeluaranFormProps {
    onSubmit: (payload: CreateExpensePayload) => Promise<void> | void;
    onCancel?: () => void;
    title?: string;
    initialCategory?: string;
    initialCostType?: CostType;
    initialTemplates?: ExpenseTemplate[];
    onSaveTemplate?: (template: ExpenseTemplate) => void;
}

export function InputPengeluaranForm(props: InputPengeluaranFormProps) {
    const form = useInputPengeluaranForm(props);

    return (
        <div className="space-y-4">
            {props.title && <h3 className="text-base font-bold text-zinc-900">{props.title}</h3>}

            <ExpenseTemplateSelector
                templates={form.templates}
                selectedTemplateId={form.selectedTemplateId}
                loading={form.loadingTemplates}
                disabled={form.savingTemplate}
                onSelect={form.handleSelectTemplate}
                onDelete={form.deleteTemplate}
            />

            <form onSubmit={form.handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <InputField
                        id="tanggal"
                        label="Tanggal"
                        type="date"
                        value={form.tanggal}
                        onChange={(e) => {
                            form.setTanggal(e.target.value);
                            if (form.error) form.setError("");
                        }}
                        required
                    />
                    <SelectField
                        id="kategori"
                        label="Kategori"
                        value={form.kategori}
                        onChange={(e) => {
                            form.setKategori(e.target.value);
                            form.resetTemplateSelection();
                        }}
                        options={kategoriPengeluaranOptions}
                    />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <SelectField
                        id="jenisBiaya"
                        label="Jenis biaya"
                        value={form.jenisBiaya}
                        onChange={(e) => {
                            form.setJenisBiaya(e.target.value as CostType);
                            form.resetTemplateSelection();
                        }}
                        options={jenisBiayaOptions}
                    />
                    <SelectField
                        id="metodeBayar"
                        label="Metode bayar"
                        value={form.metodeBayar}
                        onChange={(e) => form.setMetodeBayar(e.target.value)}
                        options={metodeBayarPengeluaranOptions}
                    />
                </div>

                <InputField
                    id="keterangan"
                    label="Keterangan Pengeluaran"
                    placeholder="Contoh: Pupuk NPK 50 kg, Gaji 2 pekerja kebun"
                    value={form.keterangan}
                    onChange={(e) => {
                        form.setKeterangan(e.target.value);
                        form.resetTemplateSelection();
                    }}
                    required
                />

                <ExpenseCalculator
                    quantity={form.kuantitas}
                    onQuantityChange={(val) => {
                        form.setKuantitas(val);
                        if (form.error) form.setError("");
                    }}
                    unit={form.satuan}
                    onUnitChange={form.setSatuan}
                    unitPrice={form.hargaSatuan}
                    onUnitPriceChange={(val) => {
                        form.setHargaSatuan(val);
                        form.resetTemplateSelection();
                    }}
                    subtotal={form.totalAmount}
                    canSaveTemplate={form.canSaveTemplate}
                    onSaveAsTemplate={form.handleSaveCurrentAsTemplate}
                />

                <InputField
                    id="catatan"
                    label="Catatan tambahan (opsional)"
                    placeholder="Keterangan transaksi, nomor nota, atau info vendor"
                    value={form.catatan}
                    onChange={(e) => form.setCatatan(e.target.value)}
                />

                <ExpenseReceiptField file={form.receiptFile} onChange={form.setReceiptFile} />

                {form.error && <p className="text-xs font-medium text-red-600">{form.error}</p>}

                <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3.5 py-2.5 text-sm">
                    <div className="flex flex-col">
                        <span className="text-xs text-zinc-500">Total Pengeluaran</span>
                        <span className="text-[11px] font-medium text-zinc-400">
                            {form.jenisBiaya} Cost &bull; {form.kategori}
                        </span>
                    </div>
                    <span className="text-base font-bold text-zinc-900">
                        {new Intl.NumberFormat("id-ID", {
                            style: "currency",
                            currency: "IDR",
                            maximumFractionDigits: 0,
                        }).format(form.totalAmount)}
                    </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                    {props.onCancel && (
                        <button
                            type="button"
                            onClick={props.onCancel}
                            className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition cursor-pointer"
                        >
                            Batal
                        </button>
                    )}
                    <Button
                        type="submit"
                        loading={form.submitting}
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