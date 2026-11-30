"use client";

import { useState, FormEvent } from "react";
import {
    CostType,
    CreateExpensePayload,
    ExpenseTemplate,
    kategoriPengeluaranOptions,
    metodeBayarPengeluaranOptions,
} from "@/types/expense";
import { useExpenseTemplates } from "@/hooks/useExpenseTemplates";
import {
    buildCreateExpensePayload,
    calculateExpenseTotal,
    validateExpenseForm,
} from "@/rules/expenseRules";

interface UseInputPengeluaranFormParams {
    onSubmit: (payload: CreateExpensePayload) => Promise<void> | void;
    initialCategory?: string;
    initialCostType?: CostType;
    initialTemplates?: ExpenseTemplate[];
    onSaveTemplate?: (template: ExpenseTemplate) => void;
}

export function useInputPengeluaranForm({
    onSubmit,
    initialCategory,
    initialCostType,
    initialTemplates,
    onSaveTemplate,
}: UseInputPengeluaranFormParams) {
    const [tanggal, setTanggal] = useState(() => new Date().toLocaleDateString("en-CA"));
    const [kategori, setKategori] = useState(
        initialCategory ?? kategoriPengeluaranOptions[0]?.value ?? "Pupuk"
    );
    const [jenisBiaya, setJenisBiaya] = useState<CostType>(initialCostType ?? "Variable");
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
    const [submitting, setSubmitting] = useState(false);

    const templateHook = useExpenseTemplates(initialTemplates);
    const totalAmount = calculateExpenseTotal(kuantitas, hargaSatuan);

    function resetTemplateSelection() {
        templateHook.setSelectedTemplateId("");
        if (error) setError("");
    }

    function handleSelectTemplate(id: string) {
        if (!id) {
            templateHook.setSelectedTemplateId("");
            return;
        }

        const tpl = templateHook.applyTemplate(id);
        if (!tpl) return;

        setKeterangan(tpl.description);
        setKategori(tpl.category);
        setJenisBiaya(tpl.costType === "Fixed" ? "Fixed" : "Variable");
        setHargaSatuan(tpl.unitPrice.toString());
        setSatuan(tpl.unit || "unit");
        if (!kuantitas || kuantitas === "0") {
            setKuantitas("1");
        }
        if (error) setError("");
    }

    async function handleSaveCurrentAsTemplate() {
        const trimmed = keterangan.trim();
        if (!trimmed) {
            setError("Isi nama keterangan terlebih dahulu untuk menyimpan sebagai template.");
            return;
        }

        const saved = await templateHook.saveTemplate({
            description: trimmed,
            category: kategori,
            costType: jenisBiaya,
            unitPrice: Number.parseFloat(hargaSatuan) || 0,
            unit: satuan.trim() || "unit",
        });

        if (saved) {
            onSaveTemplate?.(saved);
            if (error) setError("");
        }
    }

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

        setSubmitting(true);
        setError("");

        try {
            await onSubmit(
                buildCreateExpensePayload({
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
                })
            );
        } catch (err: unknown) {
            setError(
                err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan pengeluaran."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return {
        tanggal,
        setTanggal,
        kategori,
        setKategori,
        jenisBiaya,
        setJenisBiaya,
        metodeBayar,
        setMetodeBayar,
        keterangan,
        setKeterangan,
        kuantitas,
        setKuantitas,
        satuan,
        setSatuan,
        hargaSatuan,
        setHargaSatuan,
        catatan,
        setCatatan,
        receiptFile,
        setReceiptFile,
        error,
        setError,
        submitting,
        totalAmount,
        canSaveTemplate: Boolean(keterangan.trim()),
        templates: templateHook.templates,
        selectedTemplateId: templateHook.selectedTemplateId,
        loadingTemplates: templateHook.loading,
        savingTemplate: templateHook.submitting,
        deleteTemplate: templateHook.deleteTemplate,
        resetTemplateSelection,
        handleSelectTemplate,
        handleSaveCurrentAsTemplate,
        handleSubmit,
    };
}