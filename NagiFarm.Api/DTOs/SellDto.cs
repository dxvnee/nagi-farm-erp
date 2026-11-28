using NagiFarm.Api.Models;

namespace NagiFarm.Api.DTOs;

public record SellResponse(
    Guid Id,
    string BuyerId,
    string? Notes,
    decimal TotalWeightKg,
    decimal Discount,
    decimal DeliveryFee,
    DateOnly SellDate,
    SellChannel Channel,
    PaymentStatus Status,
    decimal TotalPrice,
    DateTime CreatedAt,
    List<SellItemResponse> Items
);

public record SellItemResponse(
    Guid Id,
    string Grade,
    decimal WeightKg,
    decimal PricePerKg,
    decimal TotalPrice
);

public class CreateSellRequest
{
    public DateOnly SellDate { get; set; }
    public string? BuyerId { get; set; }
    public string? BuyerName { get; set; }
    public string? Notes { get; set; }
    public decimal Discount { get; set; }
    public decimal DeliveryFee { get; set; }
    public decimal ShippingCost { get => DeliveryFee; set => DeliveryFee = value; }
    public SellChannel Channel { get; set; }
    public PaymentStatus Status { get; set; }
    public PaymentStatus PaymentStatus { get => Status; set => Status = value; }
    public List<CreateSellItemRequest> Items { get; set; } = [];

    public string GetEffectiveBuyer() =>
        !string.IsNullOrWhiteSpace(BuyerName) ? BuyerName.Trim() : (BuyerId?.Trim() ?? string.Empty);
}

public record CreateSellItemRequest(
    string Grade,
    decimal WeightKg,
    decimal PricePerKg,
    decimal? TotalPrice = null
);
