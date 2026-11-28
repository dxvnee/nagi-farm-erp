using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;

namespace NagiFarm.Api.Services.Interfaces;

public interface ISellService
{
    Task<SellResponse> CreateSellAsync(CreateSellRequest request, CancellationToken ct = default);
    Task<List<SellResponse>> GetAllSellsAsync(CancellationToken ct = default);
    Task<SellResponse> GetSellByIdAsync(Guid id, CancellationToken ct = default);
    Task<SellResponse> UpdatePaymentStatusAsync(Guid id, PaymentStatus status, CancellationToken ct = default);
}
