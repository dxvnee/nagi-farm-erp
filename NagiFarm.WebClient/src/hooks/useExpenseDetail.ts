"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "@/lib/toast";
import { expenseService } from "@/services/expenseServices";
import type { Expense, UpdateExpensePayload } from "@/types/expense";

export function useExpenseDetail(id: string) {
    const [expense, setExpense] = useState<Expense | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadExpense = useCallback(async () => {
        if (!id) return;
        setLoading(true);
        setError(null);
        try {
            const data = await expenseService.getById(id);
            setExpense(data);
        } catch (err) {
            const message = err instanceof Error ? err.message : "Gagal memuat rincian pengeluaran.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        loadExpense();
    }, [loadExpense]);

    async function updateExpense(payload: UpdateExpensePayload): Promise<boolean> {
        if (!id) return false;
        setSaving(true);
        try {
            const updated = await expenseService.update(id, payload);
            setExpense(updated);
            setIsEditing(false);
            toast.success("Rincian pengeluaran berhasil diperbarui.");
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Gagal memperbarui pengeluaran.";
            toast.error(message);
            return false;
        } finally {
            setSaving(false);
        }
    }

    async function deleteExpense(): Promise<boolean> {
        if (!id) return false;
        setDeleting(true);
        try {
            await expenseService.delete(id);
            toast.success("Pengeluaran berhasil dihapus.");
            return true;
        } catch (err) {
            const message = err instanceof Error ? err.message : "Gagal menghapus pengeluaran.";
            toast.error(message);
            return false;
        } finally {
            setDeleting(false);
        }
    }

    return {
        expense,
        loading,
        saving,
        deleting,
        isEditing,
        setIsEditing,
        error,
        reloadExpense: loadExpense,
        updateExpense,
        deleteExpense,
    };
}