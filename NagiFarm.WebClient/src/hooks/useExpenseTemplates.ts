"use client";

import { useEffect, useState } from "react";
import { toast } from "@/lib/toast";
import {
    ExpenseTemplate,
    CreateExpenseTemplatePayload,
} from "@/types/expense";
import { expenseTemplateService } from "@/services/expenseTemplateServices";

export function useExpenseTemplates(initialTemplates?: ExpenseTemplate[]) {
    const [templates, setTemplates] = useState<ExpenseTemplate[]>(initialTemplates ?? []);
    const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    async function refreshTemplates() {
        setLoading(true);
        try {
            const data = await expenseTemplateService.getAll();
            setTemplates(data);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal memuat template pengeluaran.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refreshTemplates();
    }, []);

    function applyTemplate(id: string): ExpenseTemplate | undefined {
        setSelectedTemplateId(id);
        if (!id) return undefined;

        const found = templates.find((t) => t.id === id);
        if (found) {
            toast.success(`Template "${found.description}" diterapkan.`);
        }
        return found;
    }

    async function saveTemplate(
        payload: CreateExpenseTemplatePayload
    ): Promise<ExpenseTemplate | null> {
        const description = payload.description.trim();
        if (!description) return null;

        setSubmitting(true);
        try {
            const saved = await expenseTemplateService.create({
                ...payload,
                description,
                unit: payload.unit.trim() || "unit",
            });

            setTemplates((prev) => [
                saved,
                ...prev.filter(
                    (t) => t.description.toLowerCase() !== saved.description.toLowerCase()
                ),
            ]);
            setSelectedTemplateId(saved.id);
            toast.success(`Template "${saved.description}" disimpan.`);
            return saved;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menyimpan template.");
            return null;
        } finally {
            setSubmitting(false);
        }
    }

    async function deleteTemplate(id: string): Promise<boolean> {
        setSubmitting(true);
        try {
            await expenseTemplateService.delete(id);
            setTemplates((prev) => prev.filter((t) => t.id !== id));
            setSelectedTemplateId((prev) => (prev === id ? "" : prev));
            toast.success("Template dihapus.");
            return true;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menghapus template.");
            return false;
        } finally {
            setSubmitting(false);
        }
    }

    return {
        templates,
        selectedTemplateId,
        loading,
        submitting,
        setSelectedTemplateId,
        refreshTemplates,
        applyTemplate,
        saveTemplate,
        deleteTemplate,
    };
}