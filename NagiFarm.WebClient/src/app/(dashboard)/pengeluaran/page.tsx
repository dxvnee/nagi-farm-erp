import type { Metadata } from "next";
import { PengeluaranClient } from "@/components/pengeluaran/PengeluaranClient";

export const metadata: Metadata = {
    title: "Pengeluaran",
    description: "Catatan pengeluaran, fixed cost, dan variable cost NAGI Farm",
};

export default function PengeluaranPage() {
    return <PengeluaranClient />;
}