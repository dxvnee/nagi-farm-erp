using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Common;
using NagiFarm.Api.Data;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Services;

public class HarvestService(AppDbContext db) : IHarvestService
{
    public async Task<HarvestResponse> CreateHarvestAsync(CreateHarvestRequest request, CancellationToken ct = default)
    {
        if (request.Items == null || request.Items.Count == 0)
        {
            throw new AppException("Item panen tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        var validItems = request.Items.Where(i => i.WeightKg > 0).ToList();
        if (validItems.Count == 0)
        {
            throw new AppException("Isi minimal satu berat panen lebih dari 0 kg.", StatusCodes.Status400BadRequest);
        }

        var totalWeight = validItems.Sum(i => i.WeightKg);
        var totalFruits = validItems.Sum(i => i.FruitCount);

        var harvest = new Harvest
        {
            HarvestDate = request.HarvestDate,
            BlockId = string.IsNullOrWhiteSpace(request.BlockId) ? null : request.BlockId.Trim(),
            Notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim(),
            TotalWeightKg = totalWeight,
            TotalFruitCount = totalFruits,
            Items = validItems.ConvertAll(i => new HarvestItem
            {
                Grade = i.Grade.Trim().ToUpperInvariant(),
                WeightKg = i.WeightKg,
                FruitCount = i.FruitCount
            })
        };

        db.Harvests.Add(harvest);
        await db.SaveChangesAsync(ct);

        return MapToResponse(harvest);
    }

    public async Task<List<HarvestResponse>> GetAllHarvestsAsync(CancellationToken ct = default)
    {
        var harvests = await db.Harvests
            .AsNoTracking()
            .Include(h => h.Items)
            .OrderByDescending(h => h.HarvestDate)
            .ThenByDescending(h => h.CreatedAt)
            .ToListAsync(ct);

        return harvests.ConvertAll(MapToResponse);
    }

    public async Task<HarvestResponse> GetHarvestByIdAsync(Guid id, CancellationToken ct = default)
    {
        var harvest = await db.Harvests
            .AsNoTracking()
            .Include(h => h.Items)
            .FirstOrDefaultAsync(h => h.Id == id, ct)
            ?? throw new AppException("Data panen tidak ditemukan.", StatusCodes.Status404NotFound);

        return MapToResponse(harvest);
    }

    private static HarvestResponse MapToResponse(Harvest harvest)
    {
        return new HarvestResponse(
            harvest.Id,
            harvest.HarvestDate,
            harvest.BlockId,
            harvest.Notes,
            harvest.TotalWeightKg,
            harvest.TotalFruitCount,
            harvest.CreatedAt,
            [.. harvest.Items.Select(i => new HarvestItemResponse(
                i.Id,
                i.Grade,
                i.WeightKg,
                i.FruitCount
            ))]
        );
    }
}
