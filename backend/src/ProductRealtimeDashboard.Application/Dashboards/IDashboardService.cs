namespace ProductRealtimeDashboard.Application.Dashboards;

public interface IDashboardService
{
    Task<YoneticiDashboardDto> GetYoneticiAsync(CancellationToken ct);
    Task<ForecastDashboardDto> GetForecastAsync(CancellationToken ct);
    Task<PlanlamaciDashboardDto> GetPlanlamaciAsync(CancellationToken ct);
    Task<SahaSefiDashboardDto> GetSahaSefiAsync(CancellationToken ct);
    Task<OperatorDashboardDto> GetOperatorAsync(CancellationToken ct);
    Task<BolumDetayiDashboardDto> GetBolumDetayiAsync(string department, CancellationToken ct);
    Task<MrpDashboardDto> GetMrpAsync(CancellationToken ct);
    Task<SatinalmaDashboardDto> GetSatinalmaAsync(CancellationToken ct);
    Task<FireDashboardDto> GetFireAsync(CancellationToken ct);
    Task<MemnuniyetDashboardDto> GetMemnuniyetAsync(CancellationToken ct);
}
