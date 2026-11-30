using Microsoft.EntityFrameworkCore;
using NagiFarm.Api.Common;
using NagiFarm.Api.Data;
using NagiFarm.Api.DTOs;
using NagiFarm.Api.Models;
using NagiFarm.Api.Services.Interfaces;

namespace NagiFarm.Api.Services;

public class ExpenseService(AppDbContext db, IWebHostEnvironment env) : IExpenseService
{
    private static readonly HashSet<string> AllowedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];
    private const long MaxFileSizeBytes = 5 * 1024 * 1024;

    public async Task<ExpenseResponse> CreateAsync(CreateExpenseRequest request, CancellationToken ct = default)
    {
        var normalizedCostType = NormalizeCostType(request.CostType);
        var description = request.Description.Trim();
        var category = request.Category.Trim();
        var paymentMethod = request.PaymentMethod.Trim();
        var unit = string.IsNullOrWhiteSpace(request.Unit) ? "unit" : request.Unit.Trim();
        var notes = string.IsNullOrWhiteSpace(request.Notes) ? null : request.Notes.Trim();

        if (string.IsNullOrWhiteSpace(description))
            throw new AppException("Keterangan pengeluaran wajib diisi.", 400);

        if (request.Quantity <= 0 || request.UnitPrice <= 0)
            throw new AppException("Kuantitas dan harga satuan harus lebih besar dari 0.", 400);

        var calculatedAmount = decimal.Round(request.Quantity * request.UnitPrice, 2);
        var receiptUrl = await SaveReceiptAsync(request.ReceiptFile, ct);

        var expense = new Expense
        {
            ExpenseDate = request.ExpenseDate,
            Category = category,
            CostType = normalizedCostType,
            PaymentMethod = paymentMethod,
            Description = description,
            Quantity = request.Quantity,
            Unit = unit,
            UnitPrice = request.UnitPrice,
            Amount = calculatedAmount,
            ReceiptUrl = receiptUrl,
            Notes = notes
        };

        db.Expenses.Add(expense);
        await db.SaveChangesAsync(ct);

        return MapToResponse(expense);
    }

    public async Task<List<ExpenseResponse>> GetAllAsync(CancellationToken ct = default)
    {
        return await db.Expenses
            .AsNoTracking()
            .OrderByDescending(e => e.ExpenseDate)
            .ThenByDescending(e => e.CreatedAt)
            .Select(e => MapToResponse(e))
            .ToListAsync(ct);
    }

    public async Task<ExpenseResponse> GetByIdAsync(Guid id, CancellationToken ct = default)
    {
        var expense = await db.Expenses
            .AsNoTracking()
            .FirstOrDefaultAsync(e => e.Id == id, ct)
            ?? throw new AppException("Data pengeluaran tidak ditemukan.", 404);

        return MapToResponse(expense);
    }

    public async Task DeleteAsync(Guid id, CancellationToken ct = default)
    {
        var expense = await db.Expenses.FirstOrDefaultAsync(e => e.Id == id, ct)
            ?? throw new AppException("Data pengeluaran tidak ditemukan.", 404);

        db.Expenses.Remove(expense);
        await db.SaveChangesAsync(ct);
    }

    private static string NormalizeCostType(string costType)
    {
        if (string.Equals(costType.Trim(), "Fixed", StringComparison.OrdinalIgnoreCase))
            return "Fixed";

        if (string.Equals(costType.Trim(), "Variable", StringComparison.OrdinalIgnoreCase))
            return "Variable";

        throw new AppException("Jenis biaya harus berupa 'Variable' atau 'Fixed'.", 400);
    }

    private async Task<string?> SaveReceiptAsync(IFormFile? file, CancellationToken ct)
    {
        if (file is null || file.Length == 0)
            return null;

        if (file.Length > MaxFileSizeBytes)
            throw new AppException("Ukuran file lampiran maksimal 5 MB.", 400);

        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!AllowedExtensions.Contains(ext))
            throw new AppException("Format lampiran harus berupa gambar atau PDF.", 400);

        var webRoot = env.WebRootPath ?? Path.Combine(env.ContentRootPath, "wwwroot");
        var uploadDir = Path.Combine(webRoot, "uploads", "expenses");
        Directory.CreateDirectory(uploadDir);

        var fileName = $"{Guid.NewGuid()}{ext}";
        var filePath = Path.Combine(uploadDir, fileName);

        await using var stream = new FileStream(filePath, FileMode.Create);
        await file.CopyToAsync(stream, ct);

        return $"/uploads/expenses/{fileName}";
    }

    private static ExpenseResponse MapToResponse(Expense e) => new()
    {
        Id = e.Id,
        ExpenseDate = e.ExpenseDate,
        Category = e.Category,
        CostType = e.CostType,
        PaymentMethod = e.PaymentMethod,
        Description = e.Description,
        Quantity = e.Quantity,
        Unit = e.Unit,
        UnitPrice = e.UnitPrice,
        Amount = e.Amount,
        ReceiptUrl = e.ReceiptUrl,
        Notes = e.Notes,
        CreatedAt = e.CreatedAt
    };
}