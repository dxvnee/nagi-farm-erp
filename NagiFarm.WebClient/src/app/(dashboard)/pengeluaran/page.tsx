import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { PengeluaranHeaderActions } from "@/components/pengeluaran/PengeluaranHeaderActions";
import { PengeluaranStats } from "@/components/pengeluaran/PengeluaranStats";
import { PengeluaranTable } from "@/components/pengeluaran/PengeluaranTable";

export const metadata: Metadata = {
    title: "Pengeluaran",
    description: "Catatan pengeluaran, fixed cost, dan variable cost NAGI Farm",
};

export default function PengeluaranPage() {
    return (
        <section className="space-y-6">
            <PageHeader
                title="Pengeluaran"
                action={<PengeluaranHeaderActions />}
            />

            <PengeluaranStats />

            <Card>
                <PengeluaranTable />
            </Card>
        </section>
    );
}
