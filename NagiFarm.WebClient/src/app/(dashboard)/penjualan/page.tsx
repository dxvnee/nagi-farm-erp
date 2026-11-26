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

            <Card className="p-5">
                <PenjualanTable />
            </Card>
        </section>
    );
}
