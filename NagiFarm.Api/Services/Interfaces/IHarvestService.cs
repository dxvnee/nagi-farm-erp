using NagiFarm.Api.DTOs;

namespace NagiFarm.Api.Services.Interfaces;

public interface IHarvestService
{
    Task<HarvestResponse> CreateHarvestAsync(CreateHarvestRequest request, CancellationToken ct = default);
    Task<List<HarvestResponse>> GetAllHarvestsAsync(CancellationToken ct = default);
    Task<HarvestResponse> GetHarvestByIdAsync(Guid id, CancellationToken ct = default);
}
