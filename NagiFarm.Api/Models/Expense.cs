using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace NagiFarm.Api.Models;

[Table("expenses")]
public class Expense
{
    [Key]
    public Guid Id { get; set; }

    public DateOnly ExpenseDate { get; set; }

    [Required, MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [Required, MaxLength(20)]
    public string CostType { get; set; } = "Variable"; // "Variable" | "Fixed"

    [Required, MaxLength(50)]
    public string PaymentMethod { get; set; } = "Kas / Tunai";

    [Required, MaxLength(255)]
    public string Description { get; set; } = string.Empty;

    [Column(TypeName = "numeric(12,2)")]
    public decimal Quantity { get; set; }

    [Required, MaxLength(30)]
    public string Unit { get; set; } = "unit";

    [Column(TypeName = "numeric(14,2)")]
    public decimal UnitPrice { get; set; }

    [Column(TypeName = "numeric(14,2)")]
    public decimal Amount { get; set; }

    [MaxLength(500)]
    public string? ReceiptUrl { get; set; }

    [MaxLength(500)]
    public string? Notes { get; set; }

    public DateTime CreatedAt { get; set; }
}