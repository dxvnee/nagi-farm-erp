"use client";

import { useRef, ChangeEvent } from "react";
import { Paperclip, FileText } from "lucide-react";

interface ExpenseReceiptFieldProps {
    file: File | null;
    onChange: (file: File | null) => void;
}

export function ExpenseReceiptField({ file, onChange }: ExpenseReceiptFieldProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
        onChange(e.target.files?.[0] ?? null);
    }

    function handleRemove() {
        onChange(null);
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    }

    return (
        <div className="space-y-1.5">
            <label className="block text-sm font-medium text-zinc-700">
                Lampiran Nota / Kwitansi
            </label>
            <input
                ref={inputRef}
                type="file"
                accept="image/*,application/pdf"
                className="hidden"
                onChange={handleFileChange}
            />

            {!file ? (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/50 py-2.5 text-xs font-semibold text-zinc-600 transition hover:border-nagi-magenta hover:bg-nagi-magenta-50/20 hover:text-nagi-magenta cursor-pointer"
                >
                    <Paperclip className="h-3.5 w-3.5" />
                    <span>Lampirkan foto nota / file kwitansi</span>
                </button>
            ) : (
                <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs">
                    <div className="flex items-center gap-2 truncate text-zinc-700">
                        <FileText className="h-4 w-4 shrink-0 text-nagi-magenta" />
                        <span className="truncate font-medium">{file.name}</span>
                        <span className="text-zinc-400 shrink-0">
                            ({(file.size / 1024).toFixed(0)} KB)
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="ml-2 text-xs font-medium text-red-500 hover:text-red-700 cursor-pointer shrink-0"
                    >
                        Hapus
                    </button>
                </div>
            )}
        </div>
    );
}