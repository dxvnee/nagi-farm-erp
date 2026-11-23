"use client";

import { Plus } from "lucide-react";

interface PenjualanHeaderActionsProps {
    onNewSaleClick?: () => void;
}

export function PenjualanHeaderActions({ onNewSaleClick }: PenjualanHeaderActionsProps) {
    return (
        <div className="flex items-center gap-2">
            <button
                type="button"
                onClick={onNewSaleClick}
                className="inline-flex items-center gap-1 rounded-full bg-nagi-magenta px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-nagi-magenta/25 transition hover:bg-nagi-magenta-dark active:scale-98 cursor-pointer"
            >
                <Plus className="h-3.5 w-3.5" />
                <span>Penjualan baru</span>
            </button>
        </div>
    );
}
