namespace NagiFarm.Api.Models;

public class Sell
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateOnly SellDate { get; set; }
    public string BuyerId { get; set; } = string.Empty;
    public string? Notes { get; set; }
    public decimal TotalWeightKg { get; set; }
    public decimal Discount { get; set; }
    public decimal DeliveryFee { get; set; }
    public SellChannel Channel { get; set; }
    public PaymentStatus Status { get; set; }
    public decimal TotalPrice { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<SellItem> Items { get; set; } = [];

}

public class SellItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid SellId { get; set; }
    public string Grade { get; set; } = string.Empty;
    public decimal WeightKg { get; set; }
    public decimal PricePerKg { get; set; }
    public decimal TotalPrice { get; set; }

    public Sell? Sell { get; set; }
}
