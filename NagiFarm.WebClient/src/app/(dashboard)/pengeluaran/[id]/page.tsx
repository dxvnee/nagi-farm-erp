import type { Metadata } from "next";
import { ExpenseDetailClient } from "@/components/pengeluaran/ExpenseDetailClient";

export const metadata: Metadata = {
    title: "Rincian Pengeluaran",
    description: "Detail, ubah, atau hapus catatan pengeluaran NAGI Farm",
};

interface PengeluaranDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function PengeluaranDetailPage({ params }: PengeluaranDetailPageProps) {
    const { id } = await params;

    return <ExpenseDetailClient expenseId={id} backHref="/pengeluaran" />;
}