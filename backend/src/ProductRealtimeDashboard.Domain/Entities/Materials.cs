using ProductRealtimeDashboard.Domain.Common;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Domain.Entities;

public class Material : EntityBase
{
    public string Code { get; set; } = default!;
    public string Name { get; set; } = default!;       // Sünger
    public string Unit { get; set; } = default!;       // kg, m², set
    public AbcClass AbcClass { get; set; }
    public decimal MinStock { get; set; }
    public decimal MaxStock { get; set; }
    public decimal ReorderPoint { get; set; }
    public decimal CurrentStock { get; set; }
    public decimal CurrentPrice { get; set; }
    public decimal Price30dAgo { get; set; }
}

public class MaterialPriceSnapshot
{
    public DateTime Timestamp { get; set; }            // hypertable partition key (later)
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MaterialId { get; set; }
    public decimal Price { get; set; }
}

public class Supplier : EntityBase
{
    public string Code { get; set; } = default!;
    public string Name { get; set; } = default!;       // Sünger A.Ş.
    public string Category { get; set; } = default!;   // sünger / sunta / kumaş / metal
    public SupplierGrade Grade { get; set; }
    public decimal OnTimeDeliveryPercent { get; set; }
    public decimal QualityPercent { get; set; }
    public decimal PaymentTermsDays { get; set; }
    public bool IsActive { get; set; } = true;
}

public class PurchaseOrder : EntityBase
{
    public string Code { get; set; } = default!;       // PO-2026-0412
    public Guid SupplierId { get; set; }
    public Supplier Supplier { get; set; } = default!;
    public Guid MaterialId { get; set; }
    public Material Material { get; set; } = default!;
    public decimal Quantity { get; set; }
    public decimal TotalAmount { get; set; }
    public DateTime OrderedAt { get; set; }
    public DateTime PromisedAt { get; set; }
    public DateTime? ReceivedAt { get; set; }
    public PurchaseOrderStatus Status { get; set; }
    public int? DaysLate { get; set; }
}

public class MrpSuggestion : EntityBase
{
    public Guid MaterialId { get; set; }
    public Material Material { get; set; } = default!;
    public decimal SuggestedQty { get; set; }
    public decimal EstimatedAmount { get; set; }
    public Guid SuggestedSupplierId { get; set; }
    public Supplier SuggestedSupplier { get; set; } = default!;
    public string Reason { get; set; } = default!;
    public bool Approved { get; set; }
}

public class AgingItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MaterialId { get; set; }
    public int AgeDays { get; set; }
    public decimal Quantity { get; set; }
    public decimal Value { get; set; }
    public string SuggestedAction { get; set; } = default!;
}

public class ForwardContract : EntityBase
{
    public Guid SupplierId { get; set; }
    public Guid MaterialId { get; set; }
    public decimal Price { get; set; }
    public decimal Quantity { get; set; }
    public DateTime ValidFrom { get; set; }
    public DateTime ValidTo { get; set; }
}
