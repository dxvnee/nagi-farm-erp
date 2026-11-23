import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { PengeluaranHeaderActions } from "@/components/pengeluaran/PengeluaranHeaderActions";
import { PengeluaranStats } from "@/components/pengeluaran/PengeluaranStats";
import { PengeluaranTable } from "@/components/pengeluaran/PengeluaranTable";
import { InputPengeluaranForm } from "@/components/pengeluaran/InputPengeluaranForm";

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

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 xl:col-span-8">
                    <Card className="border-zinc-200/80 p-6 bg-white shadow-xs">
                        <PengeluaranTable />
                    </Card>
                </div>

                <div className="lg:col-span-5 xl:col-span-4">
                    <Card className="border-zinc-200/80 p-6 bg-white shadow-xs">
                        <InputPengeluaranForm />
                    </Card>
                </div>
            </div>
        </section>
    );
}
