"use client";

import { useState } from "react";
import { UserPlus, Trash2, Check, ChevronDown } from "lucide-react";
import { Buyer } from "@/types/sell";

interface BuyerSelectorProps {
    value: string;
    onChange: (name: string, defaultChannel?: string) => void;
    buyers: Buyer[];
    onSaveBuyer: (name: string) => void;
    onDeleteBuyer: (id: string) => void;
    isSaved: boolean;
    feedback: string | null;
}

export function BuyerSelector({
    value,
    onChange,
    buyers,
    onSaveBuyer,
    onDeleteBuyer,
    isSaved,
    feedback,
}: BuyerSelectorProps) {
    const [selectedId, setSelectedId] = useState("");

    function handleSelect(id: string) {
        setSelectedId(id);
        if (!id) return;
        const found = buyers.find((b) => b.id === id);
        if (found) {
            onChange(found.name, found.defaultChannel);
        }
    }

    const canSave = value.trim().length > 0 && !isSaved;

    return (
        <div className="space-y-1.5">
            <div className="flex items-center justify-between">
                <label
                    htmlFor="pembeli"
                    className="block text-sm font-medium text-zinc-700"
                >
                    Pembeli
                </label>
                {feedback && (
                    <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600 transition">
                        <Check className="h-3 w-3" />
                        <span>{feedback}</span>
                    </span>
                )}
            </div>

            {/* Dropdown pembeli tersimpan */}
            <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                    <select
                        id="saved-buyer-select"
                        value={selectedId}
                        onChange={(e) => handleSelect(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 pr-7 text-xs text-zinc-700 transition focus:border-nagi-magenta focus:outline-none focus:ring-2 focus:ring-nagi-magenta/10 cursor-pointer"
                    >
                        <option value="">-- Pilih pembeli tersimpan --</option>
                        {buyers.map((b) => (
                            <option key={b.id} value={b.id}>
                                {b.name} {b.defaultChannel ? `(${b.defaultChannel})` : ""}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                </div>

                {selectedId && (
                    <button
                        type="button"
                        onClick={() => {
                            onDeleteBuyer(selectedId);
                            setSelectedId("");
                        }}
                        title="Hapus pembeli terpilih dari daftar tersimpan"
                        className="rounded-xl border border-red-200 bg-white p-1.5 text-red-500 hover:bg-red-50 hover:border-red-300 transition cursor-pointer shrink-0"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                )}
            </div>

            {/* Input nama pembeli + tombol Simpan jika belum tersimpan */}
            <div className="relative flex items-center">
                <input
                    id="pembeli"
                    type="text"
                    placeholder="Nama pembeli / reseller"
                    value={value}
                    onChange={(e) => {
                        onChange(e.target.value);
                        setSelectedId("");
                    }}
                    required
                    className={`w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-nagi-magenta focus:outline-none focus:ring-4 focus:ring-nagi-magenta/10 ${
                        canSave ? "pr-24" : ""
                    }`}
                />

                {canSave && (
                    <button
                        type="button"
                        onClick={() => onSaveBuyer(value)}
                        title="Simpan nama pembeli ini ke daftar agar bisa dipakai lagi"
                        className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-lg border border-nagi-magenta/30 bg-nagi-magenta/5 px-2 py-1 text-xs font-semibold text-nagi-magenta transition hover:bg-nagi-magenta-50 active:scale-98 cursor-pointer shadow-2xs"
                    >
                        <UserPlus className="h-3 w-3" />
                        <span>Simpan</span>
                    </button>
                )}
            </div>
        </div>
    );
}
