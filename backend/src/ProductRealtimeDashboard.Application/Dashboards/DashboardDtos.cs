namespace ProductRealtimeDashboard.Application.Dashboards;

// Shared DTOs for all dashboards (lightweight, faithfully matching the front-end mocks)

public record KpiDto(string Label, string Value, string? Sub, string? Delta, string? Tone, string? Direction);

public record AiBriefDto(string Title, string Body, string? Action);

// 01 YONETICI
public record YoneticiDashboardDto(
    string Week,
    DateTime LastUpdated,
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    ChannelSummaryDto[] Channels,
    TriggerSplitDto[] TriggerSplit,
    MaterialPriceRowDto[] MaterialPrices,
    string MaterialPriceWarning,
    StoreHeatmapDto Heatmap,
    TopProductDto[] TopProducts,
    SatisfactionDto Satisfaction
);

public record ChannelSummaryDto(string Name, decimal Revenue, int Quantity, decimal AvgPrice, string SharePercent, string Delta);
public record TriggerSplitDto(string Channel, int Percent, string Label, string Color);
public record MaterialPriceRowDto(string Name, decimal Price, decimal DeltaPercent);
public record StoreHeatmapDto(string[] Stores, HeatmapRowDto[] Rows);
public record HeatmapRowDto(string Sku, int[] CoverDays);
public record TopProductDto(string Name, string Variant, int Quantity, int WidthPercent);
public record SatisfactionDto(int Nps, decimal AvgRating, decimal ReturnPercent, int OpenComplaints, string ImprovementNote);

// 02 FORECAST
public record ForecastDashboardDto(
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    ForecastSeriesDto Series,
    SeasonalHeatmapDto Heatmap,
    AiSuggestionCardDto[] Suggestions,
    EventDto[] Events
);
public record ForecastSeriesDto(string[] Months, int[] Forecast, int?[] Actual, int[] Lower, int[] Upper);
public record SeasonalHeatmapDto(string[] Categories, string[] Months, int[][] Values);
public record AiSuggestionCardDto(string Title, string Body, string Action, string Tone);
public record EventDto(DateTime Date, string Title, string? Detail, decimal ImpactPercent);

// 03 PLANLAMACI
public record PlanlamaciDashboardDto(
    KpiDto[] Kpis,
    GanttRowDto[] Gantt,
    ConflictDto[] Conflicts,
    WhatIfPanelDto WhatIf,
    StoreReplenishmentDto[] StoreQueue
);
public record GanttRowDto(string Line, GanttBarDto[] Bars);
public record GanttBarDto(string Code, double StartHour, double DurationHour, string Tone, string Label);
public record ConflictDto(string Title, string Detail, string Severity, string? Action);
public record WhatIfPanelDto(string BeforeText, string AfterText, string AiNote);
public record StoreReplenishmentDto(string Store, string Sku, int Need, string Pill, string Eta);

// 04 SAHA SEFI
public record SahaSefiDashboardDto(
    KpiDto[] Kpis,
    LineCardDto[] Lines,
    BufferRowDto[] Buffers,
    IssueCardDto[] Issues
);
public record LineCardDto(string Code, string Name, string Department, string Status, string? Reason, decimal Efficiency, int CurrentRunPercent);
public record BufferRowDto(string Stage, int Capacity, int CurrentLevel, string Zone, string? Warning);
public record IssueCardDto(string Title, string Detail, string Severity, int? MinutesOpen, string? Action);

// 05 OPERATOR
public record OperatorDashboardDto(
    string Greeting,
    string Avatar,
    string Clock,
    OperatorActiveJobDto ActiveJob,
    OperatorMaterialDto[] Materials,
    OperatorQueueDto[] Queue,
    OperatorPerfDto Perf
);
public record OperatorActiveJobDto(string Code, string Product, string Step, int Done, int Total, int ProgressPercent);
public record OperatorMaterialDto(string Name, string Status, string? Note);
public record OperatorQueueDto(string Code, string Product, string PlannedAt, string Priority);
public record OperatorPerfDto(int TodayTotal, int TodayGood, decimal QualityPercent, int Streak, string Note);

// 06 BOLUM DETAYI
public record BolumDetayiDashboardDto(
    string ActiveTab,
    string[] Tabs,
    KpiDto[] OeeBreakdown,
    ShiftRowDto[] Shifts,
    MachineHealthDto[] Machines,
    RejectReasonDto[] Rejects,
    OperatorRowDto[] Operators,
    KpiDto[] FireMaliyet
);
public record ShiftRowDto(string Code, decimal OeePercent, int Qty);
public record MachineHealthDto(string Name, decimal HealthPercent, string Status, string? Warning);
public record RejectReasonDto(string Reason, int Count, decimal Percent);
public record OperatorRowDto(string Name, decimal OeePercent, int Qty, decimal QualityPercent, int IssueCount);

// 07 MRP
public record MrpDashboardDto(
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    StockMeterRowDto[] StockMeters,
    MrpSuggestionDto[] Suggestions,
    AbcSummaryDto Abc,
    AgingItemDto[] Aging
);
public record StockMeterRowDto(string Material, string Unit, decimal Min, decimal Max, decimal Reorder, decimal Current, string Tone);
public record MrpSuggestionDto(string Material, decimal Quantity, string Unit, decimal Amount, string Supplier, string Reason);
public record AbcSummaryDto(int A, int B, int C, decimal AValue, decimal BValue, decimal CValue);
public record AgingItemDto(string Material, int AgeDays, decimal Quantity, decimal Value, string Action);

// 08 SATINALMA
public record SatinalmaDashboardDto(
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    PoFunnelDto[] Funnel,
    LatePoDto[] Late,
    SupplierScorecardDto[] Suppliers,
    MaterialPriceTrendDto[] PriceTrends
);
public record PoFunnelDto(string Stage, int Count, decimal Amount);
public record LatePoDto(string Code, string Supplier, string Material, int DaysLate, decimal Amount);
public record SupplierScorecardDto(string Name, string Category, string Grade, decimal OnTime, decimal Quality);
public record MaterialPriceTrendDto(string Material, string Unit, decimal[] Last30Days);

// 09 FIRE
public record FireDashboardDto(
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    ScrapByChannelDto[] ByChannel,
    ScrapCategoryDto[] Categories,
    FireSeriesDto Series,
    TopScrapSkuDto[] TopSkus
);
public record ScrapByChannelDto(string Channel, decimal Percent, decimal Cost, string[] Sources);
public record ScrapCategoryDto(string Name, decimal Percent, decimal Cost);
public record FireSeriesDto(string[] Months, decimal[] Magaza, decimal[] Showroom, decimal[] ETicaret, decimal Target);
public record TopScrapSkuDto(string Sku, int Count, decimal Cost, decimal Percent);

// 10 MEMNUNIYET
public record MemnuniyetDashboardDto(
    AiBriefDto[] AiBriefs,
    KpiDto[] Kpis,
    NpsBreakdownDto Nps,
    NpsByChannelDto[] NpsChannels,
    KpiDto[] SshSummary,
    ComplaintCategoryDto[] Categories,
    ReviewDto[] Reviews,
    ReturnReasonDto[] Returns,
    ProductComplaintDto[] ProductMap
);
public record NpsBreakdownDto(int Score, int Promoters, int Passives, int Detractors, int Total);
public record NpsByChannelDto(string Channel, int Score);
public record ComplaintCategoryDto(string Name, int Count, decimal Percent);
public record ReviewDto(string Customer, int Stars, string Comment, string? Product, DateTime At, string Source);
public record ReturnReasonDto(string Reason, int Count, decimal Percent);
public record ProductComplaintDto(string Product, int Complaints, int Warranty, int InProduction);
