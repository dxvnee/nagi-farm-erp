namespace NagiFarm.Api.Models;

public enum SellChannel
{
    Langsung,
    Direct = Langsung,
    Mall,
    Reseller,
    Online
}

public enum PaymentStatus
{
    Hutang,
    Unpaid = Hutang,
    Debt = Hutang,
    Lunas,
    Paid = Lunas,
    Settled = Lunas,
    Cicilan,
    Installment = Cicilan
}

