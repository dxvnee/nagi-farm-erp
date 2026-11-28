using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Common;
using NagiFarm.Api.Data;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Services;

public class SellService(AppDbContext db) : ISellService
{
    public async Task<SellResponse> CreateSellAsync(CreateSellRequest request, CancellationToken ct = default)
    {
        if (request.Items == null || request.Items.Count == 0)
        {
            throw new AppException("Item penjualan tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        var validItems = request.Items.Where(i => i.WeightKg > 0).ToList();
        if (validItems.Count == 0)
        {
            throw new AppException("Isi minimal satu berat penjualan lebih dari 0 kg.", StatusCodes.Status400BadRequest);
        }

        var totalWeight = validItems.Sum(i => i.WeightKg);
        var subtotal = validItems.Sum(i => i.WeightKg * i.PricePerKg);
        var grandTotal = Math.Max(0, subtotal - request.Discount + request.DeliveryFee);

        var sell = new Sell
        {
            SellDate = request.SellDate,
            BuyerId = request.BuyerId,
            Notes = request.Notes ?? string.Empty,
            TotalWeightKg = totalWeight,
            Discount = request.Discount,
            DeliveryFee = request.DeliveryFee,
            Channel = request.Channel,
            Status = request.Status,
            TotalPrice = grandTotal,
            Items = validItems.ConvertAll(i => new SellItem
            {
                Grade = i.Grade.Trim().ToUpperInvariant(),
                WeightKg = i.WeightKg,
                PricePerKg = i.PricePerKg,
                TotalPrice = i.WeightKg * i.PricePerKg
            })
        };

        db.Sells.Add(sell);
        await db.SaveChangesAsync(ct);

        return MapToResponse(sell);
    }

    public async Task<List<SellResponse>> GetAllSellsAsync(CancellationToken ct = default)
    {
        var sells = await db.Sells
            .AsNoTracking()
            .Include(s => s.Items)
            .OrderByDescending(s => s.SellDate)
            .ThenByDescending(s => s.CreatedAt)
            .ToListAsync(ct);

        return sells.ConvertAll(MapToResponse);
    }

    public async Task<SellResponse> GetSellByIdAsync(Guid id, CancellationToken ct = default)
    {
        var sell = await db.Sells
            .AsNoTracking()
            .Include(s => s.Items)
            .FirstOrDefaultAsync(s => s.Id == id, ct)
            ?? throw new AppException("Data penjualan tidak ditemukan.", StatusCodes.Status404NotFound);

        return MapToResponse(sell);
    }

    private static SellResponse MapToResponse(Sell sell)
    {
        return new SellResponse(
            sell.Id,
            sell.BuyerId,
            sell.Notes,
            sell.TotalWeightKg,
            sell.Discount,
            sell.DeliveryFee,
            sell.SellDate,
            sell.Channel,
            sell.Status,
            sell.TotalPrice,
            sell.CreatedAt,
            [.. sell.Items.Select(i => new SellItemResponse(
                i.Id,
                i.Grade,
                i.WeightKg,
                i.PricePerKg,
                i.TotalPrice
            ))]
        );
    }

    public async Task<SellResponse> UpdatePaymentStatusAsync(Guid id, PaymentStatus status, CancellationToken ct = default)
    {
        var sell = await db.Sells
            .Include(s => s.Items)
            .FirstOrDefaultAsync(s => s.Id == id, ct)
            ?? throw new AppException("Data penjualan tidak ditemukan.", StatusCodes.Status404NotFound);

        sell.Status = status;
        sell.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync(ct);

        return MapToResponse(sell);
    }
}
