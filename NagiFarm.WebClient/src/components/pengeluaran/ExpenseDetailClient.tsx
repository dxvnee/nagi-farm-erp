"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useExpenseDetail } from "@/hooks/useExpenseDetail";
import { ExpenseDetailForm } from "./ExpenseDetailForm";

interface ExpenseDetailClientProps {
    expenseId: string;
    backHref?: string;
}

function formatTanggalLengkap(dateStr: string): string {
    const parsed = new Date(dateStr);
    if (Number.isNaN(parsed.getTime())) return dateStr;

    return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(parsed);
}

function formatRupiah(nominal: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(nominal);
}

export function ExpenseDetailClient({
    expenseId,
    backHref = "/pengeluaran",
}: ExpenseDetailClientProps) {
    const router = useRouter();
    const {
        expense,
        loading,
        saving,
        deleting,
        isEditing,
        setIsEditing,
        error,
        updateExpense,
        deleteExpense,
    } = useExpenseDetail(expenseId);

    async function handleDelete() {
        const ok = await deleteExpense();
        if (ok) {
            router.push(backHref);
        }
    }

    if (loading) {
        return (
            <section className="space-y-6">
                <PageHeader title="Rincian Pengeluaran" />
                <Card>
                    <p className="py-8 text-center text-xs text-zinc-400">
                        Memuat rincian pengeluaran...
                    </p>
                </Card>
            </section>
        );
    }

    if (error || !expense) {
        return (
            <section className="space-y-6">
                <PageHeader
                    title="Rincian Pengeluaran"
                    action={
                        <Link
                            href={backHref}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Kembali</span>
                        </Link>
                    }
                />
                <Card>
                    <p className="py-8 text-center text-xs text-red-600">
                        {error || "Data pengeluaran tidak ditemukan."}
                    </p>
                </Card>
            </section>
        );
    }

    return (
        <section className="space-y-6">
            <PageHeader
                title={isEditing ? "Edit Pengeluaran" : "Rincian Pengeluaran"}
                action={
                    <div className="flex items-center gap-2">
                        <Link
                            href={backHref}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                        >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>Kembali</span>
                        </Link>

                        {!isEditing && (
                            <Button
                                type="button"
                                onClick={() => setIsEditing(true)}
                                className="px-3.5 py-2 text-xs"
                            >
                                <Pencil className="h-3.5 w-3.5" />
                                <span>Edit</span>
                            </Button>
                        )}

                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={deleting || saving}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer disabled:opacity-50"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>{deleting ? "Menghapus..." : "Hapus"}</span>
                        </button>
                    </div>
                }
            />

            <Card>
                {isEditing ? (
                    <ExpenseDetailForm
                        expense={expense}
                        saving={saving}
                        onSave={updateExpense}
                        onCancel={() => setIsEditing(false)}
                    />
                ) : (
                    <div className="space-y-5 text-xs">
                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 pb-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold text-zinc-900">
                                        {expense.description}
                                    </span>
                                    <Badge variant={expense.costType === "Fixed" ? "fixed" : "variable"}>
                                        {expense.costType}
                                    </Badge>
                                </div>
                                <p className="text-zinc-500">
                                    {expense.category} &bull; {formatTanggalLengkap(expense.expenseDate)}
                                </p>
                            </div>

                            <div className="text-right">
                                <span className="block text-[11px] text-zinc-500">Total Nominal</span>
                                <span className="text-lg font-bold text-zinc-900">
                                    {formatRupiah(expense.amount)}
                                </span>
                            </div>
                        </div>

                        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                                <dt className="text-zinc-500">Metode Bayar</dt>
                                <dd className="mt-1 font-medium text-zinc-800">
                                    {expense.paymentMethod}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-zinc-500">Kuantitas &amp; Satuan</dt>
                                <dd className="mt-1 font-medium text-zinc-800">
                                    {expense.quantity ?? "-"} {expense.unit || "unit"}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-zinc-500">Harga Satuan</dt>
                                <dd className="mt-1 font-medium text-zinc-800">
                                    {expense.unitPrice !== undefined ? formatRupiah(expense.unitPrice) : "-"}
                                </dd>
                            </div>
                        </dl>

                        <div className="space-y-1 border-t border-zinc-100 pt-4">
                            <span className="text-zinc-500">Catatan</span>
                            <p className="font-medium text-zinc-800">
                                {expense.notes?.trim() || "Tidak ada catatan tambahan."}
                            </p>
                        </div>

                        {expense.receiptUrl && (
                            <div className="border-t border-zinc-100 pt-4">
                                <span className="block text-zinc-500 mb-1">Nota / Lampiran</span>
                                <a
                                    href={expense.receiptUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="font-medium text-nagi-magenta hover:underline"
                                >
                                    Buka file lampiran
                                </a>
                            </div>
                        )}
                    </div>
                )}
            </Card>
        </section>
    );
}