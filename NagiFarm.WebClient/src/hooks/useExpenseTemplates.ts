"use client";

import { useState, useEffect, useCallback } from "react";
import { ExpenseTemplate, DEFAULT_EXPENSE_TEMPLATES } from "@/types/expense";

const STORAGE_KEY = "nagi_expense_templates";

export function useExpenseTemplates(initialTemplates?: ExpenseTemplate[]) {
    const [templates, setTemplates] = useState<ExpenseTemplate[]>(
        initialTemplates ?? DEFAULT_EXPENSE_TEMPLATES
    );
    const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");
    const [feedback, setFeedback] = useState<string | null>(null);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setTemplates(parsed);
                }
            }
        } catch {
        }
    }, []);

    const showFeedback = useCallback((msg: string) => {
        setFeedback(msg);
        const timer = setTimeout(() => setFeedback(null), 3000);
        return () => clearTimeout(timer);
    }, []);

    const applyTemplate = useCallback(
        (id: string): ExpenseTemplate | undefined => {
            setSelectedTemplateId(id);
            if (!id) return undefined;

            const found = templates.find((t) => t.id === id);
            if (found) {
                showFeedback(`Template "${found.description}" diterapkan.`);
            }
            return found;
        },
        [templates, showFeedback]
    );

    const saveTemplate = useCallback(
        (data: Omit<ExpenseTemplate, "id">): ExpenseTemplate => {
            const newTemplate: ExpenseTemplate = {
                id: `tpl-${Date.now()}`,
                ...data,
            };

            const updated = [
                newTemplate,
                ...templates.filter(
                    (t) =>
                        t.description.toLowerCase() !==
                        data.description.toLowerCase().trim()
                ),
            ];

            setTemplates(updated);
            setSelectedTemplateId(newTemplate.id);

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch {

            }

            showFeedback(`Template "${newTemplate.description}" berhasil disimpan!`);
            return newTemplate;
        },
        [templates, showFeedback]
    );

    const deleteTemplate = useCallback(
        (id: string) => {
            const updated = templates.filter((t) => t.id !== id);
            setTemplates(updated);
            setSelectedTemplateId("");

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch {

            }

            showFeedback("Template berhasil dihapus.");
        },
        [templates, showFeedback]
    );

    return {
        templates,
        selectedTemplateId,
        feedback,
        setSelectedTemplateId,
        applyTemplate,
        saveTemplate,
        deleteTemplate,
    };
}
