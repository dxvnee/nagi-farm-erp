import { Badge, type BadgeVariant } from "@/components/ui/Badge";

interface PengeluaranItem {
    tanggal: string;
    kategori: string;
    keterangan: string;
    jenis: "Fixed" | "Variable";
    jenisVariant: BadgeVariant;
    nominal: string;
}

const pengeluaranData: PengeluaranItem[] = [
    {
        tanggal: "15 Nov",
        kategori: "Gaji pekerja",
        keterangan: "2 pekerja kebun",
        jenis: "Fixed",
        jenisVariant: "fixed",
        nominal: "Rp 3.000.000",
    },
    {
        tanggal: "12 Nov",
        kategori: "Pupuk",
        keterangan: "NPK 50 kg",
        jenis: "Variable",
        jenisVariant: "variable",
        nominal: "Rp 1.800.000",
    },
    {
        tanggal: "10 Nov",
        kategori: "Listrik pompa",
        keterangan: "Tagihan Nov",
        jenis: "Fixed",
        jenisVariant: "fixed",
        nominal: "Rp 600.000",
    },
    {
        tanggal: "08 Nov",
        kategori: "Kemasan",
        keterangan: "Kresek + stiker",
        jenis: "Variable",
        jenisVariant: "variable",
        nominal: "Rp 450.000",
    },
    {
        tanggal: "05 Nov",
        kategori: "BBM angkut",
        keterangan: "Antar pesanan",
        jenis: "Variable",
        jenisVariant: "variable",
        nominal: "Rp 380.000",
    },
    {
        tanggal: "01 Nov",
        kategori: "Penyusutan",
        keterangan: "Pompa, tiang, pickup",
        jenis: "Fixed",
        jenisVariant: "fixed",
        nominal: "Rp 1.150.000",
    },
    {
        tanggal: "20 Nov",
        kategori: "Perawatan",
        keterangan: "Pemupukan Blok A",
        jenis: "Variable",
        jenisVariant: "variable",
        nominal: "Rp 720.000",
    },
];

export function PengeluaranTable() {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
                <thead>
                    <tr className="border-b border-zinc-100 text-zinc-500 font-medium">
                        <th className="pb-3 font-normal">Tanggal</th>
                        <th className="pb-3 font-normal">Kategori</th>
                        <th className="pb-3 font-normal">Keterangan</th>
                        <th className="pb-3 text-center font-normal">Jenis</th>
                        <th className="pb-3 text-right font-normal">Nominal</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                    {pengeluaranData.map((row, idx) => (
                        <tr key={idx} className="text-zinc-800">
                            <td className="py-3.5 font-normal text-zinc-600 whitespace-nowrap">
                                {row.tanggal}
                            </td>
                            <td className="py-3.5 font-medium whitespace-nowrap">
                                {row.kategori}
                            </td>
                            <td className="py-3.5 font-normal text-zinc-600 whitespace-nowrap">
                                {row.keterangan}
                            </td>
                            <td className="py-3.5 text-center whitespace-nowrap">
                                <Badge variant={row.jenisVariant}>
                                    {row.jenis}
                                </Badge>
                            </td>
                            <td className="py-3.5 text-right font-medium whitespace-nowrap">
                                {row.nominal}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
