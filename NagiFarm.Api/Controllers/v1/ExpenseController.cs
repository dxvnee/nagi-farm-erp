using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using NagiFarm.Api.Common;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Controllers.v1;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/expense")]
public class ExpenseController(IExpenseService expenseService) : ControllerBase
{
    [HttpPost]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> Create([FromForm] CreateExpenseRequest request, CancellationToken ct)
    {
        var result = await expenseService.CreateAsync(request, ct);
        return StatusCode(
            StatusCodes.Status201Created,
            ApiResponse<ExpenseResponse>.Ok(result, "Pengeluaran berhasil disimpan.")
        );
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var result = await expenseService.GetAllAsync(ct);
        return Ok(ApiResponse<List<ExpenseResponse>>.Ok(result));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id, CancellationToken ct)
    {
        var result = await expenseService.GetByIdAsync(id, ct);
        return Ok(ApiResponse<ExpenseResponse>.Ok(result));
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await expenseService.DeleteAsync(id, ct);
        return Ok(ApiResponse<object?>.Ok(null, "Pengeluaran berhasil dihapus."));
    }
}