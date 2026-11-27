using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using NagiFarm.Api.Common;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Controllers.v1;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/panen")]
public class HarvestController(IHarvestService harvestService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateHarvestRequest request, CancellationToken ct)
    {
        var result = await harvestService.CreateHarvestAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, ApiResponse<HarvestResponse>.Ok(result, "Data panen berhasil disimpan."));
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var result = await harvestService.GetAllHarvestsAsync(ct);
        return Ok(ApiResponse<List<HarvestResponse>>.Ok(result));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id, CancellationToken ct)
    {
        var result = await harvestService.GetHarvestByIdAsync(id, ct);
        return Ok(ApiResponse<HarvestResponse>.Ok(result));
    }
}
