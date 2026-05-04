using ProductRealtimeDashboard.Domain.Common;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Domain.Entities;

public class Line : EntityBase
{
    public string Code { get; set; } = default!;       // CNC-A
    public string Name { get; set; } = default!;
    public string Department { get; set; } = default!; // CNC, Edge, Boya, Montaj, ...
    public LineStatus Status { get; set; }
    public int CapacityPerHour { get; set; }
    public string? StatusReason { get; set; }
    public decimal EfficiencyPercent { get; set; }     // şu anki hat efficiency
}

public class Operator : EntityBase
{
    public string Code { get; set; } = default!;
    public string FullName { get; set; } = default!;
    public string SkillsCsv { get; set; } = "";
    public Guid? AssignedLineId { get; set; }
    public string? AvatarInitials { get; set; }
}

public class ProductionOrder : EntityBase
{
    public string Code { get; set; } = default!;       // IE-2087-01
    public Guid ProductId { get; set; }
    public Product Product { get; set; } = default!;
    public int Quantity { get; set; }
    public ProductionOrderStatus Status { get; set; }
    public DateTime PlannedStart { get; set; }
    public DateTime PlannedEnd { get; set; }
    public DateTime? ActualStart { get; set; }
    public DateTime? ActualEnd { get; set; }
    public string? StoreCode { get; set; }             // hangi mağaza için
    public Severity Priority { get; set; }
}

public class Operation : EntityBase
{
    public Guid ProductionOrderId { get; set; }
    public ProductionOrder ProductionOrder { get; set; } = default!;
    public Guid LineId { get; set; }
    public Line Line { get; set; } = default!;
    public Guid? OperatorId { get; set; }
    public string Name { get; set; } = default!;
    public int Sequence { get; set; }
    public OperationStatus Status { get; set; }
    public DateTime PlannedStart { get; set; }
    public DateTime PlannedEnd { get; set; }
    public DateTime? ActualStart { get; set; }
    public DateTime? ActualEnd { get; set; }
    public int Done { get; set; }
    public int Total { get; set; }
}

public class OeeSnapshot
{
    public DateTime Timestamp { get; set; }
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid LineId { get; set; }
    public string Department { get; set; } = default!;
    public string ShiftCode { get; set; } = default!;  // V1/V2/V3
    public decimal Availability { get; set; }
    public decimal Performance { get; set; }
    public decimal Quality { get; set; }
    public decimal Oee { get; set; }
    public int GoodCount { get; set; }
    public int ScrapCount { get; set; }
}

public class IssueEvent : EntityBase
{
    public DateTime At { get; set; }
    public Guid? LineId { get; set; }
    public string Title { get; set; } = default!;
    public string? Detail { get; set; }
    public Severity Severity { get; set; }
    public bool Resolved { get; set; }
    public string? AssignedTo { get; set; }
    public int? MinutesOpen { get; set; }
}

public class BufferState
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime Timestamp { get; set; }
    public string Stage { get; set; } = default!;      // Ebatlama -> CNC, vs
    public int Capacity { get; set; }
    public int CurrentLevel { get; set; }
    public BufferZone Zone { get; set; }
}
