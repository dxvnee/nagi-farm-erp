import { api } from "@/lib/api";
import {
    ExpenseTemplate,
    CreateExpenseTemplatePayload,
    UpdateExpenseTemplatePayload,
} from "@/types/expense";

export const expenseTemplateService = {
    async create(payload: CreateExpenseTemplatePayload): Promise<ExpenseTemplate> {
        const { data } = await api.post<ExpenseTemplate>("expense-template", payload);
        return data;
    },
    async getAll(): Promise<ExpenseTemplate[]> {
        const { data } = await api.get<ExpenseTemplate[]>("expense-template");
        return data;
    },
    async getById(id: string): Promise<ExpenseTemplate> {
        const { data } = await api.get<ExpenseTemplate>(`expense-template/${id}`);
        return data;
    },
    async update(id: string, payload: UpdateExpenseTemplatePayload): Promise<ExpenseTemplate> {
        const { data } = await api.put<ExpenseTemplate>(`expense-template/${id}`, payload);
        return data;
    },
    async delete(id: string): Promise<void> {
        await api.delete(`expense-template/${id}`);
    },
};