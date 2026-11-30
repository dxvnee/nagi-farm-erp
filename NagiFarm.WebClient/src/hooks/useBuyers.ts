"use client";

import { useEffect, useState } from "react";
import { toast } from "@/lib/toast";
import { buyerService } from "@/services/buyerServices";
import { BuyerResponse, CreateBuyerPayload, UpdateBuyerPayload } from "@/types/buyer";
import {
    buildCreateBuyerPayload,
    buildUpdateBuyerPayload,
    findDuplicateBuyer,
    normalizeBuyerName,
} from "@/rules/buyerRules";

export function useBuyers() {
    const [buyers, setBuyers] = useState<BuyerResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    async function refreshBuyers() {
        setLoading(true);
        try {
            const data = await buyerService.getAll();
            setBuyers(data);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal memuat pembeli.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        refreshBuyers();
    }, []);

    async function saveBuyer(input: string | CreateBuyerPayload): Promise<BuyerResponse | null> {
        const name = normalizeBuyerName(input);
        if (!name) return null;

        const existing = findDuplicateBuyer(buyers, name);
        if (existing) {
            toast.error(`Pembeli "${existing.name}" sudah ada.`);
            return existing;
        }

        setSubmitting(true);
        try {
            const created = await buyerService.create(buildCreateBuyerPayload(input));
            setBuyers((prev) => [created, ...prev]);
            toast.success(`Pembeli "${created.name}" disimpan.`);
            return created;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menyimpan pembeli.");
            return null;
        } finally {
            setSubmitting(false);
        }
    }

    async function updateBuyer(id: string, payload: UpdateBuyerPayload): Promise<BuyerResponse | null> {
        setSubmitting(true);
        try {
            const updated = await buyerService.update(id, buildUpdateBuyerPayload(payload));
            setBuyers((prev) => prev.map((b) => (b.id === id ? updated : b)));
            toast.success(`Pembeli "${updated.name}" diperbarui.`);
            return updated;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal memperbarui pembeli.");
            return null;
        } finally {
            setSubmitting(false);
        }
    }

    async function deleteBuyer(id: string): Promise<boolean> {
        setSubmitting(true);
        try {
            await buyerService.delete(id);
            setBuyers((prev) => prev.filter((b) => b.id !== id));
            toast.success("Pembeli dihapus.");
            return true;
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal menghapus pembeli.");
            return false;
        } finally {
            setSubmitting(false);
        }
    }

    function isBuyerSaved(name: string): boolean {
        return Boolean(findDuplicateBuyer(buyers, name));
    }

    return {
        buyers,
        loading,
        submitting,
        refreshBuyers,
        saveBuyer,
        updateBuyer,
        deleteBuyer,
        isBuyerSaved,
    };
}