import { api } from "@/lib/api";
import { CreateExpensePayload, Expense, UpdateExpensePayload } from "@/types/expense";

function toFormData(payload: CreateExpensePayload): FormData {
    const formData = new FormData();
    formData.append("expenseDate", payload.expenseDate);
    formData.append("category", payload.category);
    formData.append("costType", payload.costType);
    formData.append("paymentMethod", payload.paymentMethod);
    formData.append("description", payload.description.trim());
    formData.append("quantity", String(payload.quantity));
    formData.append("unit", payload.unit?.trim() || "unit");
    formData.append("unitPrice", String(payload.unitPrice));
    formData.append("amount", String(payload.amount));

    if (payload.notes?.trim()) {
        formData.append("notes", payload.notes.trim());
    }

    if (payload.receiptFile) {
        formData.append("receiptFile", payload.receiptFile);
    }

    return formData;
}

export const expenseService = {
    async create(payload: CreateExpensePayload): Promise<Expense> {
        const { data } = await api.post<Expense>("/expense", toFormData(payload));
        return data;
    },
    async update(id: string, payload: UpdateExpensePayload): Promise<Expense> {
        const { data } = await api.put<Expense>(`/expense/${id}`, toFormData(payload));
        return data;
    },
    async getAll(): Promise<Expense[]> {
        const { data } = await api.get<Expense[]>("/expense");
        return data;
    },
    async getById(id: string): Promise<Expense> {
        const { data } = await api.get<Expense>(`/expense/${id}`);
        return data;
    },
    async delete(id: string): Promise<void> {
        await api.delete(`/expense/${id}`);
    },
};