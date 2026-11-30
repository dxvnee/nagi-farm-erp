using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace NagiFarm.Api.DTOs;

public class CreateExpenseRequest
{
    [Required]
    public DateOnly ExpenseDate { get; set; }

    [Required, MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [Required]
    public string CostType { get; set; } = "Variable";

    [Required, MaxLength(50)]
    public string PaymentMethod { get; set; } = "Kas / Tunai";

    [Required, MaxLength(255)]
    public string Description { get; set; } = string.Empty;

    [Range(0.01, double.MaxValue)]
    public decimal Quantity { get; set; }

    [Required, MaxLength(30)]
    public string Unit { get; set; } = "unit";

    [Range(0.01, double.MaxValue)]
    public decimal UnitPrice { get; set; }

    public decimal? Amount { get; set; }

    public IFormFile? ReceiptFile { get; set; }

    [MaxLength(500)]
    public string? Notes { get; set; }
}

public class ExpenseResponse
{
    public Guid Id { get; set; }
    public DateOnly ExpenseDate { get; set; }
    public string Category { get; set; } = string.Empty;
    public string CostType { get; set; } = string.Empty;
    public string PaymentMethod { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal Quantity { get; set; }
    public string Unit { get; set; } = string.Empty;
    public decimal UnitPrice { get; set; }
    public decimal Amount { get; set; }
    public string? ReceiptUrl { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
}