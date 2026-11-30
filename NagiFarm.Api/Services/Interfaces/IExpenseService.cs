using NagiFarm.Api.DTOs;

namespace NagiFarm.Api.Services.Interfaces;

public interface IExpenseService
{
    Task<ExpenseResponse> CreateAsync(CreateExpenseRequest request, CancellationToken ct = default);
    Task<List<ExpenseResponse>> GetAllAsync(CancellationToken ct = default);
    Task<ExpenseResponse> GetByIdAsync(Guid id, CancellationToken ct = default);
    Task DeleteAsync(Guid id, CancellationToken ct = default);
}