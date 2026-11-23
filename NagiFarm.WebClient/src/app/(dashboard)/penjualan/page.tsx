import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { PenjualanHeaderActions } from "@/components/penjualan/PenjualanHeaderActions";
import { PenjualanStats } from "@/components/penjualan/PenjualanStats";
import { PenjualanTable } from "@/components/penjualan/PenjualanTable";
import { InputPenjualanForm } from "@/components/penjualan/InputPenjualanForm";

export const metadata: Metadata = {
    title: "Penjualan",
    description: "Monitoring penjualan, arus kas masuk, dan piutang NAGI Farm",
};

export default function PenjualanPage() {
    return (
        <section className="space-y-6">
            <PageHeader
                title="Penjualan"
                action={<PenjualanHeaderActions />}
            />

            <PenjualanStats />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 xl:col-span-8">
                    <Card className="border-zinc-200/80 p-6 bg-white shadow-xs">
                        <PenjualanTable />
                    </Card>
                </div>

                <div className="lg:col-span-5 xl:col-span-4">
                    <Card className="border-zinc-200/80 p-6 bg-white shadow-xs">
                        <InputPenjualanForm />
                    </Card>
                </div>
            </div>
        </section>
    );
}
