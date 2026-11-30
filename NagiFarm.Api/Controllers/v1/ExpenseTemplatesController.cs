using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using NagiFarm.Api.Common;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Controllers.v1;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/expense-template")]
public class ExpenseTemplateController(IExpenseTemplateService expenseTemplateService) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Save([FromBody] SaveExpenseTemplateRequest request, CancellationToken ct)
    {
        var result = await expenseTemplateService.SaveTemplateAsync(request, ct);
        return StatusCode(
            StatusCodes.Status201Created,
            ApiResponse<ExpenseTemplateResponse>.Ok(result, "Template pengeluaran berhasil disimpan.")
        );
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct)
    {
        var result = await expenseTemplateService.GetAllTemplatesAsync(ct);
        return Ok(ApiResponse<List<ExpenseTemplateResponse>>.Ok(result));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id, CancellationToken ct)
    {
        var result = await expenseTemplateService.GetTemplateByIdAsync(id, ct);
        return Ok(ApiResponse<ExpenseTemplateResponse>.Ok(result));
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(
        Guid id,
        [FromBody] UpdateExpenseTemplateRequest request,
        CancellationToken ct)
    {
        var result = await expenseTemplateService.UpdateTemplateAsync(id, request, ct);
        return Ok(ApiResponse<ExpenseTemplateResponse>.Ok(result, "Template pengeluaran berhasil diperbarui."));
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id, CancellationToken ct)
    {
        await expenseTemplateService.DeleteTemplateAsync(id, ct);
        return Ok(ApiResponse<object?>.Ok(null, "Template pengeluaran berhasil dihapus."));
    }
}