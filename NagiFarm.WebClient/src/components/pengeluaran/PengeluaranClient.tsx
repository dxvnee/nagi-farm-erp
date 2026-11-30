"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { PengeluaranHeaderActions } from "@/components/pengeluaran/PengeluaranHeaderActions";
import { PengeluaranStats } from "@/components/pengeluaran/PengeluaranStats";
import { PengeluaranTable } from "@/components/pengeluaran/PengeluaranTable";
import { useExpenses } from "@/hooks/useExpenses";

export function PengeluaranClient() {
    const { expenses, loading, saveExpense } = useExpenses();

    return (
        <section className="space-y-6">
            <PageHeader
                title="Pengeluaran"
                action={<PengeluaranHeaderActions onAddExpense={saveExpense} />}
            />

            <PengeluaranStats />

            <Card>
                <PengeluaranTable expenses={expenses} loading={loading} />
            </Card>
        </section>
    );
}