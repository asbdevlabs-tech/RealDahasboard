using ProductRealtimeDashboard.Domain.Common;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Domain.Entities;

public class Store : EntityBase
{
    public string Code { get; set; } = default!;       // İST·BŞH
    public string Name { get; set; } = default!;       // Bahçeşehir
    public string City { get; set; } = default!;       // İstanbul
    public string Region { get; set; } = default!;     // Marmara
}

public class Product : EntityBase
{
    public string Code { get; set; } = default!;
    public string Name { get; set; } = default!;       // Aurora 3'lü kanepe
    public string Category { get; set; } = default!;   // Oturma
    public string DefaultVariant { get; set; } = default!; // gri
    public decimal Price { get; set; }
}

public class SalesOrder : EntityBase
{
    public string OrderNumber { get; set; } = default!;
    public DateTime OrderedAt { get; set; }
    public Guid? StoreId { get; set; }
    public Store? Store { get; set; }
    public SalesChannelType Channel { get; set; }
    public OrderTriggerType Trigger { get; set; }
    public Guid ProductId { get; set; }
    public Product Product { get; set; } = default!;
    public int Quantity { get; set; }
    public decimal Amount { get; set; }                // ciro
    public string Variant { get; set; } = default!;
}

public class StoreStockSnapshot
{
    public DateTime Timestamp { get; set; }
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid StoreId { get; set; }
    public Guid ProductId { get; set; }
    public int OnHand { get; set; }
    public int WeeklySalesAvg { get; set; }
    public int CoverDays { get; set; }                 // Aurora gri Bahçeşehir = 2 gün
}
