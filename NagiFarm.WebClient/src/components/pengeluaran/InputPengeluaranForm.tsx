"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";

const kategoriOptions = [
    { label: "Pupuk", value: "Pupuk" },
    { label: "Gaji pekerja", value: "Gaji pekerja" },
    { label: "Listrik pompa", value: "Listrik pompa" },
    { label: "Kemasan", value: "Kemasan" },
    { label: "BBM angkut", value: "BBM angkut" },
    { label: "Penyusutan", value: "Penyusutan" },
    { label: "Perawatan", value: "Perawatan" },
    { label: "Lainnya", value: "Lainnya" },
];

const jenisBiayaOptions = [
    { label: "Variable", value: "Variable" },
    { label: "Fixed", value: "Fixed" },
];

export function InputPengeluaranForm() {
    const [tanggal, setTanggal] = useState("19 Nov 2026");
    const [kategori, setKategori] = useState("Pupuk");
    const [jenisBiaya, setJenisBiaya] = useState("Variable");
    const [keterangan, setKeterangan] = useState("NPK 50 kg");
    const [nominal, setNominal] = useState("1.800.000");
    const [loading, setLoading] = useState(false);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            alert("Pengeluaran baru berhasil disimpan!");
        }, 600);
    }

    function handleAttachReceipt() {
        alert("Pilih file foto nota atau tanda terima.");
    }

    return (
        <div>
            <h3 className="text-base font-bold text-zinc-900 mb-4">
                Tambah pengeluaran
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3.5">
                <InputField
                    id="tanggal"
                    label="Tanggal"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    required
                />

                <SelectField
                    id="kategori"
                    label="Kategori"
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    options={kategoriOptions}
                />

                <SelectField
                    id="jenisBiaya"
                    label="Jenis biaya"
                    value={jenisBiaya}
                    onChange={(e) => setJenisBiaya(e.target.value)}
                    options={jenisBiayaOptions}
                />

                <InputField
                    id="keterangan"
                    label="Keterangan"
                    value={keterangan}
                    onChange={(e) => setKeterangan(e.target.value)}
                    required
                />

                <InputField
                    id="nominal"
                    label="Nominal (Rp)"
                    value={nominal}
                    onChange={(e) => setNominal(e.target.value)}
                    required
                />

                <div className="pt-1">
                    <button
                        type="button"
                        onClick={handleAttachReceipt}
                        className="w-full rounded-xl border border-nagi-magenta bg-white py-2.5 text-xs font-semibold text-nagi-magenta transition hover:bg-nagi-magenta-50 active:scale-98 cursor-pointer"
                    >
                        Lampirkan foto nota
                    </button>
                </div>

                <div className="pt-1">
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
