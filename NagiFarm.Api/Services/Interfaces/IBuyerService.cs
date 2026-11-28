using NagiFarm.Api.DTOs;

namespace NagiFarm.Api.Services.Interfaces;

public interface IBuyerService
{
    Task<BuyerResponse> CreateBuyerAsync(CreateBuyerRequest request, CancellationToken ct = default);
    Task<List<BuyerResponse>> GetAllBuyersAsync(CancellationToken ct = default);
    Task<BuyerResponse> GetBuyerByIdAsync(Guid id, CancellationToken ct = default);
    Task<BuyerResponse> UpdateBuyerAsync(Guid id, UpdateBuyerRequest request, CancellationToken ct = default);
    Task DeleteBuyerAsync(Guid id, CancellationToken ct = default);
}