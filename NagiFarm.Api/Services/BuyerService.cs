using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Common;
using NagiFarm.Api.Data;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Services;

public class BuyerService(AppDbContext db) : IBuyerService
{
    public async Task<BuyerResponse> CreateBuyerAsync(CreateBuyerRequest request, CancellationToken ct = default)
    {
        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new AppException("Nama pembeli tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        var now = DateTime.UtcNow;
        var buyer = new Buyer
        {
            Name = name,
            PhoneNumber = string.IsNullOrWhiteSpace(request.PhoneNumber) ? null : request.PhoneNumber.Trim(),
            Address = string.IsNullOrWhiteSpace(request.Address) ? null : request.Address.Trim(),
            CreatedAt = now,
            UpdatedAt = now
        };

        db.Buyers.Add(buyer);
        await db.SaveChangesAsync(ct);

        return MapToResponse(buyer);
    }

    public async Task<List<BuyerResponse>> GetAllBuyersAsync(CancellationToken ct = default)
    {
        var buyers = await db.Buyers
            .AsNoTracking()
            .OrderBy(b => b.Name)
            .ToListAsync(ct);

        return buyers.ConvertAll(MapToResponse);
    }

    public async Task<BuyerResponse> GetBuyerByIdAsync(Guid id, CancellationToken ct = default)
    {
        var buyer = await db.Buyers
            .AsNoTracking()
            .FirstOrDefaultAsync(b => b.Id == id, ct)
            ?? throw new AppException("Data pembeli tidak ditemukan.", StatusCodes.Status404NotFound);

        return MapToResponse(buyer);
    }

    public async Task<BuyerResponse> UpdateBuyerAsync(Guid id, UpdateBuyerRequest request, CancellationToken ct = default)
    {
        var buyer = await db.Buyers
            .FirstOrDefaultAsync(b => b.Id == id, ct)
            ?? throw new AppException("Data pembeli tidak ditemukan.", StatusCodes.Status404NotFound);

        var name = request.Name.Trim();
        if (string.IsNullOrWhiteSpace(name))
        {
            throw new AppException("Nama pembeli tidak boleh kosong.", StatusCodes.Status400BadRequest);
        }

        buyer.Name = name;
        buyer.PhoneNumber = string.IsNullOrWhiteSpace(request.PhoneNumber) ? null : request.PhoneNumber.Trim();
        buyer.Address = string.IsNullOrWhiteSpace(request.Address) ? null : request.Address.Trim();
        buyer.UpdatedAt = DateTime.UtcNow;

        await db.SaveChangesAsync(ct);

        return MapToResponse(buyer);
    }

    public async Task DeleteBuyerAsync(Guid id, CancellationToken ct = default)
    {
        var buyer = await db.Buyers
            .FirstOrDefaultAsync(b => b.Id == id, ct)
            ?? throw new AppException("Data pembeli tidak ditemukan.", StatusCodes.Status404NotFound);

        db.Buyers.Remove(buyer);
        await db.SaveChangesAsync(ct);
    }

    private static BuyerResponse MapToResponse(Buyer buyer)
    {
        return new BuyerResponse(
            buyer.Id,
            buyer.Name,
            buyer.PhoneNumber,
            buyer.Address,
            buyer.CreatedAt,
            buyer.UpdatedAt
        );
    }
}