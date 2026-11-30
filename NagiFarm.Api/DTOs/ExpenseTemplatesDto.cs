namespace NagiFarm.Api.DTOs;

public record ExpenseTemplateResponse(
    Guid Id,
    string Description,
    string Category,
    string CostType,
    decimal UnitPrice,
    string Unit,
    DateTime CreatedAt
);

public record SaveExpenseTemplateRequest(
    string Description,
    string Category,
    string CostType = "Variable",
    decimal UnitPrice = 0,
    string Unit = "unit"
);

public record UpdateExpenseTemplateRequest(
    string Description,
    string Category,
    string CostType = "Variable",
    decimal UnitPrice = 0,
    string Unit = "unit"
);