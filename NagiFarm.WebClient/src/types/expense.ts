export type CostType = "Fixed" | "Variable";

export const kategoriPengeluaranOptions = [
    { label: "Pupuk", value: "Pupuk" },
    { label: "Gaji pekerja", value: "Gaji pekerja" },
    { label: "Listrik pompa", value: "Listrik pompa" },
    { label: "Kemasan", value: "Kemasan" },
    { label: "BBM angkut", value: "BBM angkut" },
    { label: "Penyusutan", value: "Penyusutan" },
    { label: "Perawatan", value: "Perawatan" },
    { label: "Lainnya", value: "Lainnya" },
];

export const jenisBiayaOptions = [
    { label: "Variable", value: "Variable" },
    { label: "Fixed", value: "Fixed" },
];

export const metodeBayarPengeluaranOptions = [
    { label: "Kas / Tunai", value: "Kas / Tunai" },
    { label: "Transfer Bank", value: "Transfer Bank" },
    { label: "Hutang / Tempo", value: "Hutang / Tempo" },
];

export interface ExpenseTemplate {
    id: string;
    description: string;
    category: string;
    costType: CostType;
    unitPrice: number;
    unit: string;
}

export const DEFAULT_EXPENSE_TEMPLATES: ExpenseTemplate[] = [
    {
        id: "tpl-pupuk-npk",
        description: "Pupuk NPK 50 kg",
        category: "Pupuk",
        costType: "Variable",
        unitPrice: 900000,
        unit: "sak",
    },
    {
        id: "tpl-gaji-pekerja",
        description: "Gaji pekerja kebun",
        category: "Gaji pekerja",
        costType: "Fixed",
        unitPrice: 150000,
        unit: "orang/hari",
    },
    {
        id: "tpl-listrik-pompa",
        description: "Listrik pompa air",
        category: "Listrik pompa",
        costType: "Fixed",
        unitPrice: 600000,
        unit: "bulan",
    },
    {
        id: "tpl-kemasan",
        description: "Kresek & stiker buah",
        category: "Kemasan",
        costType: "Variable",
        unitPrice: 500,
        unit: "pcs",
    },
    {
        id: "tpl-bbm-angkut",
        description: "BBM antar pesanan",
        category: "BBM angkut",
        costType: "Variable",
        unitPrice: 100000,
        unit: "trip",
    },
    {
        id: "tpl-perawatan",
        description: "Pemupukan & perawatan blok",
        category: "Perawatan",
        costType: "Variable",
        unitPrice: 720000,
        unit: "siklus",
    },
];

export interface CreateExpensePayload {
    expenseDate: string;
    category: string;
    costType: CostType;
    paymentMethod: string;
    description: string;
    quantity?: number;
    unit?: string;
    unitPrice?: number;
    amount: number;
    receiptFile?: File | null;
    notes?: string;
}
