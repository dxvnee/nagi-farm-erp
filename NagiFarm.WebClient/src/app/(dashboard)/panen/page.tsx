import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui/Card";
import { PanenHeaderActions } from "@/components/panen/PanenHeaderActions";
import { PanenStats } from "@/components/panen/PanenStats";
import { SeasonCurveChart } from "@/components/panen/SeasonCurveChart";
import { WeeklyHarvestTable } from "@/components/panen/WeeklyHarvestTable";
import { InputPanenForm } from "@/components/panen/InputPanenForm";

export const metadata: Metadata = {
    title: "Panen, Stok & Prediksi",
    description: "Monitoring panen, kurva musim, dan pencatatan hasil panen NAGI Farm",
};

export default function PanenPage() {
    return (
        <section className="space-y-6">
            <PageHeader
                title="Panen, Stok & Prediksi"
                subtitle="Monitoring panen, kurva musim, dan pencatatan hasil panen NAGI Farm"
                action={<PanenHeaderActions />}
            />

            <PanenStats />

            <Card className="p-5 bg-white shadow-xs">
                <SeasonCurveChart />
                <WeeklyHarvestTable />
            </Card>
        </section>
    );
}
