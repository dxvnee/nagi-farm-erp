"use client";

import { useEffect, useState } from "react";
import { toast } from "@/lib/toast";
import { expenseService } from "@/services/expenseServices";
import { CreateExpensePayload, Expense } from "@/types/expense";
import { buildCreateExpensePayload } from "@/rules/expenseRules";

export function useExpenses() {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    async function refreshExpenses() {
        setLoading(true);
        try {
            const data = await expenseService.getAll();
            setExpenses(data);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal memuat pengeluaran.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refreshExpenses();
    }, []);

    async function saveExpense(payload: CreateExpensePayload): Promise<Expense | null> {
        setSubmitting(true);
        try {
            const created = await expenseService.create(
                buildCreateExpensePayload({
                    expenseDate: payload.expenseDate,
                    category: payload.category,
                    costType: payload.costType,
                    paymentMethod: payload.paymentMethod,
                    description: payload.description,
                    quantityInput: String(payload.quantity),
                    unit: payload.unit ?? "unit",
                    unitPriceInput: String(payload.unitPrice),
                    notes: payload.notes ?? "",
                    receiptFile: payload.receiptFile ?? null,
                })
            );
            setExpenses((prev) => [created, ...prev]);
            toast.success(`Pengeluaran "${created.description}" disimpan.`);
            return created;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menyimpan pengeluaran.");
            return null;
        } finally {
            setSubmitting(false);
        }
    }

    async function deleteExpense(id: string): Promise<boolean> {
        setSubmitting(true);
        try {
            await expenseService.delete(id);
            setExpenses((prev) => prev.filter((e) => e.id !== id));
            toast.success("Pengeluaran dihapus.");
            return true;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menghapus pengeluaran.");
            return false;
        } finally {
            setSubmitting(false);
        }
    }

    return {
        expenses,
        loading,
        submitting,
        refreshExpenses,
        saveExpense,
        deleteExpense,
    };
}