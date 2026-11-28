using NagiFarm.Api.DTOs;

namespace NagiFarm.Api.Services.Interfaces;

public interface ISellService
{
    Task<SellResponse> CreateSellAsync(CreateSellRequest request, CancellationToken ct = default);
    Task<List<SellResponse>> GetAllSellsAsync(CancellationToken ct = default);
    Task<SellResponse> GetSellByIdAsync(Guid id, CancellationToken ct = default);
}
