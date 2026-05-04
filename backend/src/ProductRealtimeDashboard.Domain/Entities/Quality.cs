using ProductRealtimeDashboard.Domain.Common;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Domain.Entities;

public class ScrapEvent : EntityBase
{
    public DateTime At { get; set; }
    public string Category { get; set; } = default!;   // Kesim, Boya, Döşeme, Montaj
    public string Source { get; set; } = default!;     // hat veya nedeni
    public Guid? ProductId { get; set; }
    public string? ProductName { get; set; }
    public SalesChannelType Channel { get; set; }
    public decimal Quantity { get; set; }
    public string Unit { get; set; } = default!;       // m², adet
    public decimal Cost { get; set; }
    public decimal RecoveredValue { get; set; }
    public string? RootCause { get; set; }
}

public class ComplaintTicket : EntityBase
{
    public string Code { get; set; } = default!;
    public DateTime At { get; set; }
    public string CustomerName { get; set; } = default!;
    public string? StoreCode { get; set; }
    public Guid? ProductId { get; set; }
    public string? ProductName { get; set; }
    public string Category { get; set; } = default!;   // teslimat, kalite, montaj, garanti...
    public Severity Severity { get; set; }
    public ComplaintStatus Status { get; set; }
    public string? Resolution { get; set; }
    public int? AgeDays { get; set; }
}

public class NpsResponse
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime At { get; set; }
    public SalesChannelType Channel { get; set; }
    public int Score { get; set; }                     // 0-10
    public string? Comment { get; set; }
}

public class ReturnReason
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Reason { get; set; } = default!;
    public int Count { get; set; }
    public decimal Percent { get; set; }
}

public class CustomerReview
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string CustomerName { get; set; } = default!;
    public DateTime At { get; set; }
    public int Stars { get; set; }                     // 1-5
    public string Comment { get; set; } = default!;
    public string? ProductName { get; set; }
    public string Source { get; set; } = "Google";
}
