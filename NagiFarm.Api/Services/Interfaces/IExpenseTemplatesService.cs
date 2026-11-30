using NagiFarm.Api.DTOs;

namespace NagiFarm.Api.Services.Interfaces;

public interface IExpenseTemplateService
{
    Task<ExpenseTemplateResponse> SaveTemplateAsync(SaveExpenseTemplateRequest request, CancellationToken ct = default);
    Task<List<ExpenseTemplateResponse>> GetAllTemplatesAsync(CancellationToken ct = default);
    Task<ExpenseTemplateResponse> GetTemplateByIdAsync(Guid id, CancellationToken ct = default);
    Task<ExpenseTemplateResponse> UpdateTemplateAsync(Guid id, UpdateExpenseTemplateRequest request, CancellationToken ct = default);
    Task DeleteTemplateAsync(Guid id, CancellationToken ct = default);
}