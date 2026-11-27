namespace NagiFarm.Api.DTOs;

public record CreateHarvestItemRequest(
    string Grade,
    decimal WeightKg,
    int FruitCount
);

public record CreateHarvestRequest(
    DateOnly HarvestDate,
    string? BlockId,
    string? Notes,
    List<CreateHarvestItemRequest> Items
);

public record HarvestItemResponse(
    Guid Id,
    string Grade,
    decimal WeightKg,
    int FruitCount
);

public record HarvestResponse(
    Guid Id,
    DateOnly HarvestDate,
    string? BlockId,
    string? Notes,
    decimal TotalWeightKg,
    int TotalFruitCount,
    DateTime CreatedAt,
    List<HarvestItemResponse> Items
);
