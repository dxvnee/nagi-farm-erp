using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Common;
using NagiFarm.Api.Data;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Services;

public class ExpenseTemplateService(AppDbContext db) : IExpenseTemplateService
{
    public async Task<ExpenseTemplateResponse> SaveTemplateAsync(
        SaveExpenseTemplateRequest request,
        CancellationToken ct = default)
    {
        var description = request.Description.Trim();
        if (string.IsNullOrWhiteSpace(description))
        {
            throw new AppException("Keterangan template tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        var category = request.Category.Trim();
        if (string.IsNullOrWhiteSpace(category))
        {
            throw new AppException("Kategori template tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        if (request.UnitPrice < 0)
        {
            throw new AppException("Harga satuan tidak boleh negatif.", StatusCodes.Status400BadRequest);
        }

        var costType = string.IsNullOrWhiteSpace(request.CostType) ? "Variable" : request.CostType.Trim();
        var unit = string.IsNullOrWhiteSpace(request.Unit) ? "unit" : request.Unit.Trim();
        var now = DateTime.UtcNow;

        var normalizedDesc = description.ToLowerInvariant();
        var existing = await db.ExpenseTemplates
            .FirstOrDefaultAsync(t => t.Description.ToLower() == normalizedDesc, ct);

        if (existing is not null)
        {
            existing.Description = description;
            existing.Category = category;
            existing.CostType = costType;
            existing.UnitPrice = request.UnitPrice;
            existing.Unit = unit;
            existing.CreatedAt = now;

            await db.SaveChangesAsync(ct);
            return MapToResponse(existing);
        }

        var template = new ExpenseTemplate
        {
            Description = description,
            Category = category,
            CostType = costType,
            UnitPrice = request.UnitPrice,
            Unit = unit,
            CreatedAt = now
        };

        db.ExpenseTemplates.Add(template);
        await db.SaveChangesAsync(ct);

        return MapToResponse(template);
    }

    public async Task<List<ExpenseTemplateResponse>> GetAllTemplatesAsync(CancellationToken ct = default)
    {
        var templates = await db.ExpenseTemplates
            .AsNoTracking()
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync(ct);

        return templates.ConvertAll(MapToResponse);
    }

    public async Task<ExpenseTemplateResponse> GetTemplateByIdAsync(Guid id, CancellationToken ct = default)
    {
        var template = await db.ExpenseTemplates
            .AsNoTracking()
            .FirstOrDefaultAsync(t => t.Id == id, ct)
            ?? throw new AppException("Data template pengeluaran tidak ditemukan.", StatusCodes.Status404NotFound);

        return MapToResponse(template);
    }

    public async Task<ExpenseTemplateResponse> UpdateTemplateAsync(
        Guid id,
        UpdateExpenseTemplateRequest request,
        CancellationToken ct = default)
    {
        var template = await db.ExpenseTemplates
            .FirstOrDefaultAsync(t => t.Id == id, ct)
            ?? throw new AppException("Data template pengeluaran tidak ditemukan.", StatusCodes.Status404NotFound);

        var description = request.Description.Trim();
        if (string.IsNullOrWhiteSpace(description))
        {
            throw new AppException("Keterangan template tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        var category = request.Category.Trim();
        if (string.IsNullOrWhiteSpace(category))
        {
            throw new AppException("Kategori template tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        if (request.UnitPrice < 0)
        {
            throw new AppException("Harga satuan tidak boleh negatif.", StatusCodes.Status400BadRequest);
        }

        template.Description = description;
        template.Category = category;
        template.CostType = string.IsNullOrWhiteSpace(request.CostType) ? "Variable" : request.CostType.Trim();
        template.UnitPrice = request.UnitPrice;
        template.Unit = string.IsNullOrWhiteSpace(request.Unit) ? "unit" : request.Unit.Trim();

        await db.SaveChangesAsync(ct);

        return MapToResponse(template);
    }

    public async Task DeleteTemplateAsync(Guid id, CancellationToken ct = default)
    {
        var template = await db.ExpenseTemplates
            .FirstOrDefaultAsync(t => t.Id == id, ct)
            ?? throw new AppException("Data template pengeluaran tidak ditemukan.", StatusCodes.Status404NotFound);

        db.ExpenseTemplates.Remove(template);
        await db.SaveChangesAsync(ct);
    }

    private static ExpenseTemplateResponse MapToResponse(ExpenseTemplate template)
    {
        return new ExpenseTemplateResponse(
            template.Id,
            template.Description,
            template.Category,
            template.CostType,
            template.UnitPrice,
            template.Unit,
            template.CreatedAt
        );
    }
}