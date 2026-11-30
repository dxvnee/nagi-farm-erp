"use client";

import { Bookmark, ChevronDown, Trash2 } from "lucide-react";
import { ExpenseTemplate } from "@/types/expense";

interface ExpenseTemplateSelectorProps {
    templates: ExpenseTemplate[];
    selectedTemplateId: string;
    loading?: boolean;
    disabled?: boolean;
    onSelect: (id: string) => void;
    onDelete: (id: string) => void;
}

export function ExpenseTemplateSelector({
    templates,
    selectedTemplateId,
    loading = false,
    disabled = false,
    onSelect,
    onDelete,
}: ExpenseTemplateSelectorProps) {
    return (
        <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 space-y-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                    <Bookmark className="h-3.5 w-3.5 text-nagi-magenta" />
                    <span>Pilih Template Tersimpan</span>
                </div>
                {loading && (
                    <span className="text-[11px] font-medium text-zinc-400">
                        Memuat template...
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2">
                <div className="relative flex-1">
                    <select
                        id="template-picker"
                        value={selectedTemplateId}
                        disabled={loading || disabled}
                        onChange={(e) => onSelect(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-2 pr-8 text-xs text-zinc-800 transition focus:border-nagi-magenta focus:outline-none focus:ring-2 focus:ring-nagi-magenta/10 cursor-pointer disabled:opacity-60"
                    >
                        <option value="">
                            {loading
                                ? "Memuat template dari server..."
                                : "-- Pilih template untuk autofill & perkalian --"}
                        </option>
                        {templates.map((tpl) => (
                            <option key={tpl.id} value={tpl.id}>
                                {tpl.description} ({tpl.category} &bull; {tpl.costType} &bull; Rp{" "}
                                {tpl.unitPrice.toLocaleString("id-ID")}/{tpl.unit})
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                </div>

                {selectedTemplateId && (
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() => onDelete(selectedTemplateId)}
                        title="Hapus template terpilih"
                        className="rounded-lg border border-red-200 bg-white p-2 text-red-500 hover:bg-red-50 hover:border-red-300 transition cursor-pointer shrink-0 disabled:opacity-50"
                    >
                        <Trash2 className="h-3.5 w-3.5" />
                    </button>
                )}
            </div>
        </div>
    );
}