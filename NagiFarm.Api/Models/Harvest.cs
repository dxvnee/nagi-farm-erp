namespace NagiFarm.Api.Models;

public class Harvest
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateOnly HarvestDate { get; set; }
    public string? BlockId { get; set; }
    public string? Notes { get; set; }
    public decimal TotalWeightKg { get; set; }
    public int TotalFruitCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<HarvestItem> Items { get; set; } = [];
}

public class HarvestItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid HarvestId { get; set; }
    public string Grade { get; set; } = string.Empty;
    public decimal WeightKg { get; set; }
    public int FruitCount { get; set; }

    public Harvest? Harvest { get; set; }
}
