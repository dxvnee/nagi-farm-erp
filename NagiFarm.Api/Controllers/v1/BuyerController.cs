using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using NagiFarm.Api.Common;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Controllers.v1;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/buyer")]
public class BuyerController(IBuyerService buyerService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateBuyerRequest request, CancellationToken ct)
    {
        var result = await buyerService.CreateBuyerAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, ApiResponse<BuyerResponse>.Ok(result, "Data pembeli berhasil disimpan."));
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var result = await buyerService.GetAllBuyersAsync(ct);
        return Ok(ApiResponse<List<BuyerResponse>>.Ok(result));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id, CancellationToken ct)
    {
        var result = await buyerService.GetBuyerByIdAsync(id, ct);
        return Ok(ApiResponse<BuyerResponse>.Ok(result));
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateBuyerRequest request, CancellationToken ct)
    {
        var result = await buyerService.UpdateBuyerAsync(id, request, ct);
        return Ok(ApiResponse<BuyerResponse>.Ok(result, "Data pembeli berhasil diperbarui."));
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await buyerService.DeleteBuyerAsync(id, ct);
        return Ok(ApiResponse<object?>.Ok(null, "Data pembeli berhasil dihapus."));
    }
}