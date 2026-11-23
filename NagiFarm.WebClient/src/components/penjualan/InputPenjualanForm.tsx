"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";

const saluranOptions = [
    { label: "Langsung", value: "Langsung" },
    { label: "Mall", value: "Mall" },
    { label: "Reseller", value: "Reseller" },
    { label: "Online", value: "Online" },
];

const statusBayarOptions = [
    { label: "Hutang (tempo 30 hari)", value: "Hutang (tempo 30 hari)" },
    { label: "Lunas", value: "Lunas" },
    { label: "Cicilan", value: "Cicilan" },
];

export function InputPenjualanForm() {
    const [pembeli, setPembeli] = useState("Bu Maria");
    const [saluran, setSaluran] = useState("Langsung");
    const [gradeKg, setGradeKg] = useState("A · 20 kg");
    const [hargaKg, setHargaKg] = useState("Rp 22.000");
    const [diskonOngkir, setDiskonOngkir] = useState("0");
    const [statusBayar, setStatusBayar] = useState("Hutang (tempo 30 hari)");
    const [loading, setLoading] = useState(false);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            alert("Penjualan baru berhasil disimpan!");
        }, 600);
    }

    return (
        <div>
            <h3 className="text-base font-bold text-zinc-900 mb-4">
                Penjualan baru
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3.5">
                <InputField
                    id="pembeli"
                    label="Pembeli"
                    value={pembeli}
                    onChange={(e) => setPembeli(e.target.value)}
                    required
                />

                <SelectField
                    id="saluran"
                    label="Saluran"
                    value={saluran}
                    onChange={(e) => setSaluran(e.target.value)}
                    options={saluranOptions}
                />

                <InputField
                    id="gradeKg"
                    label="Grade / kg"
                    value={gradeKg}
                    onChange={(e) => setGradeKg(e.target.value)}
                    required
                />

                <InputField
                    id="hargaKg"
                    label="Harga per kg"
                    value={hargaKg}
                    onChange={(e) => setHargaKg(e.target.value)}
                    required
                />

                <InputField
                    id="diskonOngkir"
                    label="Diskon & ongkir (Rp)"
                    value={diskonOngkir}
                    onChange={(e) => setDiskonOngkir(e.target.value)}
                />

                <SelectField
                    id="statusBayar"
                    label="Status bayar"
                    value={statusBayar}
                    onChange={(e) => setStatusBayar(e.target.value)}
                    options={statusBayarOptions}
                />

                {/* Subtotal calculation note */}
                <p className="text-xs font-normal text-zinc-500 pt-1">
                    Total: Rp 440.000 · Laba ± Rp 140.000
                </p>

                <div className="pt-2">
                    <Button
                        type="submit"
                        loading={loading}
                        loadingText="Menyimpan..."
                        className="rounded-xl w-full"
                    >
                        Simpan
                    </Button>
                </div>
            </form>
        </div>
    );
}
