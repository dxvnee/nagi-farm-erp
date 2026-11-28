using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using NagiFarm.Api.Common;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Controllers.v1;


[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/sell")]
public class SellController(ISellService sellService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateSellRequest request, CancellationToken ct)
    {
        var result = await sellService.CreateSellAsync(request, ct);
        return StatusCode(StatusCodes.Status201Created, ApiResponse<SellResponse>.Ok(result, "Data penjualan berhasil disimpan."));
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var result = await sellService.GetAllSellsAsync(ct);
        return Ok(ApiResponse<List<SellResponse>>.Ok(result));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id, CancellationToken ct)
    {
        var result = await sellService.GetSellByIdAsync(id, ct);
        return Ok(ApiResponse<SellResponse>.Ok(result));
    }

    [HttpPatch("{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(
        Guid id,
        [FromBody] UpdatePaymentStatusRequest request,
        CancellationToken ct)
    {
        var result = await sellService.UpdatePaymentStatusAsync(id, request.Status, ct);
        return Ok(ApiResponse<SellResponse>.Ok(result, "Status pembayaran berhasil diperbarui."));
    }
}
