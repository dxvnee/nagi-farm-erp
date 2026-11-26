"use client";

import { useState, useEffect, useCallback } from "react";
import { Buyer, DEFAULT_BUYERS } from "@/types/sell";

const STORAGE_KEY = "nagi_saved_buyers";

export function useBuyers(initialBuyers?: Buyer[]) {
    const [buyers, setBuyers] = useState<Buyer[]>(
        initialBuyers ?? DEFAULT_BUYERS
    );
    const [feedback, setFeedback] = useState<string | null>(null);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setBuyers(parsed);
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

    const saveBuyer = useCallback(
        (name: string, defaultChannel?: string): Buyer | null => {
            const trimmed = name.trim();
            if (!trimmed) return null;

            const existing = buyers.find(
                (b) => b.name.toLowerCase() === trimmed.toLowerCase()
            );

            if (existing) {
                showFeedback(`Pembeli "${trimmed}" sudah ada di daftar.`);
                return existing;
            }

            const newBuyer: Buyer = {
                id: `buy-${Date.now()}`,
                name: trimmed,
                defaultChannel,
            };

            const updated = [newBuyer, ...buyers];
            setBuyers(updated);

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch {
            }

            showFeedback(`Pembeli "${trimmed}" berhasil disimpan!`);
            return newBuyer;
        },
        [buyers, showFeedback]
    );

    const deleteBuyer = useCallback(
        (id: string) => {
            const updated = buyers.filter((b) => b.id !== id);
            setBuyers(updated);

            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch {
            }

            showFeedback("Pembeli berhasil dihapus.");
        },
        [buyers, showFeedback]
    );

    const isBuyerSaved = useCallback(
        (name: string): boolean => {
            const trimmed = name.trim().toLowerCase();
            if (!trimmed) return false;
            return buyers.some((b) => b.name.toLowerCase() === trimmed);
        },
        [buyers]
    );

    return {
        buyers,
        feedback,
        saveBuyer,
        deleteBuyer,
        isBuyerSaved,
    };
}
