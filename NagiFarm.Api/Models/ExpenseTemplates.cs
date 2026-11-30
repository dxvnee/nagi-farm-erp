namespace NagiFarm.Api.Models;

public class ExpenseTemplate
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Description { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string CostType { get; set; } = "Variable";
    public decimal UnitPrice { get; set; }
    public string Unit { get; set; } = "unit";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}