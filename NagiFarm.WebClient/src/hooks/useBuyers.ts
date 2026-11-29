"use client";


import { toast } from "@/lib/toast";
import { buyerService } from "@/services/buyerServices";
import { BuyerResponse, CreateBuyerPayload, UpdateBuyerPayload } from "@/types/buyer";
import { useState, useEffect, useCallback } from "react";


export function useBuyers() {
    const [buyers, setBuyers] = useState<BuyerResponse[]>([]);
    const [loading, setLoading] = useState(true);

    const refreshBuyers = useCallback(async () => {
        setLoading(true);
        try {
            setBuyers((await buyerService.getAll()));
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Gagal memuat pembeli.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        refreshBuyers();
    }, [refreshBuyers]);

    const saveBuyer = useCallback(
        async (input: string | CreateBuyerPayload): Promise<BuyerResponse | null> => {
            const rawName = typeof input === "string" ? input : input.name;
            const name = rawName.trim();
            if (!name) return null;

            const existing = buyers.find((b) => b.name.toLowerCase() === name.toLowerCase());
            if (existing) {
                toast.error(`Pembeli "${existing.name}" sudah ada.`);
                return existing;
            }

            toast.success(`Pembeli disimpan.`);

            const payload: CreateBuyerPayload =
                typeof input === "string"
                    ? { name }
                    : {
                        name,
                        phoneNumber: input.phoneNumber?.trim() || undefined,
                        address: input.address?.trim() || undefined,
                    };

            const created = await buyerService.create(payload);
            setBuyers((prev) => [created, ...prev]);
            toast.success(`Pembeli "${created.name}" diperbarui.`);
            return created;
        },
        [buyers]
    );

    const updateBuyer = useCallback(
        async (id: string, payload: UpdateBuyerPayload) => {
            const updated = await buyerService.update(id, {
                name: payload.name.trim(),
                phoneNumber: payload.phoneNumber?.trim() || null,
                address: payload.address?.trim() || null,
            });
            setBuyers((prev) => prev.map((b) => (b.id === id ? updated : b)));
            toast.success(`Pembeli "${updated.name}" diperbarui.`);
            return updated;
        },
        []
    );

    const deleteBuyer = useCallback(
        async (id: string) => {
            await buyerService.delete(id);
            setBuyers((prev) => prev.filter((b) => b.id !== id));
            toast.success("Pembeli dihapus.");
        },
        []
    );

    const isBuyerSaved = useCallback(
        (name: string) => buyers.some((b) => b.name.toLowerCase() === name.trim().toLowerCase()),
        [buyers]
    );

    return { buyers, loading, refreshBuyers, saveBuyer, updateBuyer, deleteBuyer, isBuyerSaved };
}