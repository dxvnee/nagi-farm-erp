"use client";

import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import { Expense } from "@/types/expense";
import Link from "next/link";

interface PengeluaranTableProps {
    expenses: Expense[];
    loading?: boolean;
}

function formatTanggalSingkat(dateStr: string): string {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return dateStr;

    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
    }).format(parsed);
}

function formatRupiah(nominal: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(nominal);
}

function resolveJenisVariant(costType: string): BadgeVariant {
    return costType === "Fixed" ? "fixed" : "variable";
}

function buildDetailMeta(row: Expense): string[] {
    const parts: string[] = [];

    if (row.quantity && row.unitPrice) {
        parts.push(`${row.quantity} ${row.unit || "unit"} × ${formatRupiah(row.unitPrice)}`);
    } else if (row.quantity) {
        parts.push(`${row.quantity} ${row.unit || "unit"}`);
    }

    if (row.paymentMethod) {
        parts.push(row.paymentMethod);
    }

    if (row.notes?.trim()) {
        parts.push(row.notes.trim());
    }

    return parts;
}

export function PengeluaranTable({ expenses, loading = false }: PengeluaranTableProps) {
    if (loading) {
        return (
            <div className="py-8 text-center text-xs text-zinc-400">
                Memuat data pengeluaran...
            </div>
        );
    }

    if (expenses.length === 0) {
        return (
            <div className="py-8 text-center text-xs text-zinc-400">
                Belum ada data pengeluaran tercatat.
            </div>
        );
    }

    const totalPengeluaran = expenses.reduce((acc, item) => acc + (item.amount || 0), 0);

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                <span>
                    Menampilkan <strong className="font-semibold text-zinc-700">{expenses.length}</strong> transaksi pengeluaran
                </span>
                <span>
                    Total: <strong className="font-semibold text-zinc-900">{formatRupiah(totalPengeluaran)}</strong>
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead>
                        <tr className="border-b border-zinc-100 text-zinc-500 font-medium">
                            <th className="pb-3 font-normal">Tanggal</th>
                            <th className="pb-3 font-normal">Kategori</th>
                            <th className="pb-3 font-normal">Keterangan &amp; Rincian</th>
                            <th className="pb-3 text-center font-normal">Jenis</th>
                            <th className="pb-3 text-right font-normal">Nominal</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-50">
                        {expenses.map((row) => {
                            const detailMeta = buildDetailMeta(row);

                            return (
                                <tr key={row.id} className="text-zinc-800 align-top">
                                    <td className="py-3.5 font-normal text-zinc-600 whitespace-nowrap">
                                        {formatTanggalSingkat(row.expenseDate)}
                                    </td>
                                    <td className="py-3.5 font-medium whitespace-nowrap">
                                        {row.category}
                                    </td>
                                    <td className="py-3.5 pr-4">
                                        <div className="font-medium text-zinc-800">
                                            <Link
                                                href={`/pengeluaran/${row.id}`}
                                                className="font-medium text-zinc-800 hover:text-nagi-magenta hover:underline"
                                            >
                                                {row.description}
                                            </Link>
                                        </div>
                                        {detailMeta.length > 0 && (
                                            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-500">
                                                {detailMeta.map((meta, idx) => (
                                                    <span key={idx}>
                                                        {idx > 0 && <span className="mr-2 text-zinc-300">&bull;</span>}
                                                        {meta}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        {row.receiptUrl && (
                                            <a
                                                href={row.receiptUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-1 inline-block text-[11px] font-medium text-nagi-magenta hover:underline"
                                            >
                                                Lihat nota / lampiran
                                            </a>
                                        )}
                                    </td>
                                    <td className="py-3.5 text-center whitespace-nowrap">
                                        <Badge variant={resolveJenisVariant(row.costType)}>
                                            {row.costType}
                                        </Badge>
                                    </td>
                                    <td className="py-3.5 text-right font-semibold text-zinc-900 whitespace-nowrap">
                                        {formatRupiah(row.amount)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                    <tfoot>
                        <tr className="border-t border-zinc-100 text-zinc-900">
                            <td colSpan={4} className="pt-3.5 text-right font-medium text-zinc-500">
                                Total Pengeluaran
                            </td>
                            <td className="pt-3.5 text-right font-bold">
                                {formatRupiah(totalPengeluaran)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
}