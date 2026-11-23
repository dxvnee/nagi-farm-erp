"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type FilterPeriod = "hari" | "bulan" | "tahun";

interface PengeluaranHeaderActionsProps {
    onAddExpenseClick?: () => void;
}

export function PengeluaranHeaderActions({ onAddExpenseClick }: PengeluaranHeaderActionsProps) {
    const [period, setPeriod] = useState<FilterPeriod>("hari");

    return (
        <div className="flex items-center gap-2 sm:gap-3">
            {/* Filter Pills */}
            <div className="flex items-center gap-1.5">
                <button
                    type="button"
                    onClick={() => setPeriod("hari")}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                        period === "hari"
                            ? "border border-nagi-magenta text-nagi-magenta bg-white shadow-2xs"
                            : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 bg-white"
                    }`}
                >
                    Hari
                </button>
                <button
                    type="button"
                    onClick={() => setPeriod("bulan")}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                        period === "bulan"
                            ? "border border-nagi-magenta text-nagi-magenta bg-white shadow-2xs"
                            : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 bg-white"
                    }`}
                >
                    Bulan
                </button>
                <button
                    type="button"
                    onClick={() => setPeriod("tahun")}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition cursor-pointer ${
                        period === "tahun"
                            ? "border border-nagi-magenta text-nagi-magenta bg-white shadow-2xs"
                            : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 bg-white"
                    }`}
                >
                    Tahun
                </button>
            </div>

            {/* Quick Action Button */}
            <button
                type="button"
                onClick={onAddExpenseClick}
                className="inline-flex items-center gap-1 rounded-full bg-nagi-magenta px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-nagi-magenta/25 transition hover:bg-nagi-magenta-dark active:scale-98 cursor-pointer"
            >
                <Plus className="h-3.5 w-3.5" />
                <span>Pengeluaran</span>
            </button>
        </div>
    );
}
