import { Card } from "@/components/ui/Card";

interface StatItem {
    label: string;
    value: string;
}

const statsData: StatItem[] = [
    {
        label: "Total bulan ini",
        value: "Rp 9.200.000",
    },
    {
        label: "Fixed cost",
        value: "Rp 4.500.000",
    },
    {
        label: "Variable cost",
        value: "Rp 4.700.000",
    },
];

export function PengeluaranStats() {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {statsData.map((stat) => (
                <Card
                    key={stat.label}
                    className="border-zinc-200/80 p-5 bg-white shadow-xs"
                >
                    <p className="text-xs font-normal text-zinc-500">
                        {stat.label}
                    </p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900">
                        {stat.value}
                    </h2>
                </Card>
            ))}
        </div>
    );
}
