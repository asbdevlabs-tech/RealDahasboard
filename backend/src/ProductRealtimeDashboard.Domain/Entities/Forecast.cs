using ProductRealtimeDashboard.Domain.Common;

namespace ProductRealtimeDashboard.Domain.Entities;

public class ForecastEntry
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public int Year { get; set; }
    public int Month { get; set; }
    public string Category { get; set; } = default!;   // Yatak, Oturma, Yemek, Çocuk, Ofis, Bahçe
    public int Forecast { get; set; }
    public int? Actual { get; set; }
    public int LowerBand { get; set; }
    public int UpperBand { get; set; }
}

public class ForecastEvent : EntityBase
{
    public DateTime Date { get; set; }
    public string Title { get; set; } = default!;      // Black Friday, Yılbaşı kampanyası
    public string? Detail { get; set; }
    public decimal ImpactPercent { get; set; }
}

public class AiSuggestion : EntityBase
{
    public string Section { get; set; } = default!;    // forecast/yonetici/mrp/satinalma...
    public string Title { get; set; } = default!;
    public string Body { get; set; } = default!;
    public string? Action { get; set; }
    public DateTime At { get; set; } = DateTime.UtcNow;
}
