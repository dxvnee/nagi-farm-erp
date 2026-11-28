namespace NagiFarm.Api.DTOs;

public record BuyerResponse(
    Guid Id,
    string Name,
    string? PhoneNumber,
    string? Address,
    DateTime CreatedAt,
    DateTime UpdatedAt
);
public record CreateBuyerRequest(
    string Name,
    string? PhoneNumber = null,
    string? Address = null
);
public record UpdateBuyerRequest(
    string Name,
    string? PhoneNumber = null,
    string? Address = null
);