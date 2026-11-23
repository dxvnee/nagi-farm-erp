import { Badge, type BadgeVariant } from "@/components/ui/Badge";

interface PenjualanItem {
    tanggal: string;
    pembeli: string;
    saluran: string;
    grade: string;
    kg: number;
    hargaKg: string;
    total: string;
    laba: string;
    isProfitPositive: boolean;
    status: string;
    statusVariant: BadgeVariant;
}

const penjualanData: PenjualanItem[] = [
    {
        tanggal: "19 Nov",
        pembeli: "Bu Maria",
        saluran: "Langsung",
        grade: "A",
        kg: 20,
        hargaKg: "Rp 22.000",
        total: "Rp 440.000",
        laba: "+Rp 140.000",
        isProfitPositive: true,
        status: "Hutang",
        statusVariant: "hutang",
    },
    {
        tanggal: "18 Nov",
        pembeli: "Toko Segar",
        saluran: "Mall",
        grade: "A",
        kg: 50,
        hargaKg: "Rp 20.000",
        total: "Rp 1.000.000",
        laba: "+Rp 330.000",
        isProfitPositive: true,
        status: "Cicilan",
        statusVariant: "cicilan",
    },
    {
        tanggal: "17 Nov",
        pembeli: "Rini",
        saluran: "Reseller",
        grade: "B",
        kg: 30,
        hargaKg: "Rp 15.000",
        total: "Rp 450.000",
        laba: "-Rp 20.000",
        isProfitPositive: false,
        status: "Lunas",
        statusVariant: "lunas",
    },
    {
        tanggal: "16 Nov",
        pembeli: "Pak Yohanes",
        saluran: "Langsung",
        grade: "B",
        kg: 12,
        hargaKg: "Rp 18.000",
        total: "Rp 216.000",
        laba: "+Rp 60.000",
        isProfitPositive: true,
        status: "Lunas",
        statusVariant: "lunas",
    },
];

export function PenjualanTable() {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
                <thead>
                    <tr className="border-b border-zinc-100 text-zinc-500 font-medium">
                        <th className="pb-3 font-normal">Tanggal</th>
                        <th className="pb-3 font-normal">Pembeli</th>
                        <th className="pb-3 font-normal">Saluran</th>
                        <th className="pb-3 font-normal">Grade</th>
                        <th className="pb-3 text-center font-normal">kg</th>
                        <th className="pb-3 font-normal">Harga/kg</th>
                        <th className="pb-3 font-normal">Total</th>
                        <th className="pb-3 font-normal">Laba</th>
                        <th className="pb-3 text-right font-normal">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                    {penjualanData.map((row, idx) => (
                        <tr key={idx} className="text-zinc-800">
                            <td className="py-3.5 font-normal text-zinc-600 whitespace-nowrap">
                                {row.tanggal}
                            </td>
                            <td className="py-3.5 font-medium whitespace-nowrap">
                                {row.pembeli}
                            </td>
                            <td className="py-3.5 font-normal text-zinc-600 whitespace-nowrap">
                                {row.saluran}
                            </td>
                            <td className="py-3.5 font-medium whitespace-nowrap">
                                {row.grade}
                            </td>
                            <td className="py-3.5 text-center font-normal whitespace-nowrap">
                                {row.kg}
                            </td>
                            <td className="py-3.5 font-normal text-zinc-700 whitespace-nowrap">
                                {row.hargaKg}
                            </td>
                            <td className="py-3.5 font-medium whitespace-nowrap">
                                {row.total}
                            </td>
                            <td
                                className={`py-3.5 font-bold whitespace-nowrap ${
                                    row.isProfitPositive
                                        ? "text-emerald-700"
                                        : "text-rose-700"
                                }`}
                            >
                                {row.laba}
                            </td>
                            <td className="py-3.5 text-right whitespace-nowrap">
                                <Badge variant={row.statusVariant}>
                                    {row.status}
                                </Badge>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
