using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProductRealtimeDashboard.Application.Common;
using ProductRealtimeDashboard.Application.Dashboards;

namespace ProductRealtimeDashboard.Api.Controllers;

[ApiController]
[Route("api/v1/dashboards")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _svc;
    public DashboardController(IDashboardService svc) => _svc = svc;

    [HttpGet("yonetici")]    public async Task<ActionResult<ApiResponse<YoneticiDashboardDto>>>    Yonetici(CancellationToken ct)    => Ok(ApiResponse<YoneticiDashboardDto>.Ok(await _svc.GetYoneticiAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("forecast")]    public async Task<ActionResult<ApiResponse<ForecastDashboardDto>>>    Forecast(CancellationToken ct)    => Ok(ApiResponse<ForecastDashboardDto>.Ok(await _svc.GetForecastAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("planlamaci")]  public async Task<ActionResult<ApiResponse<PlanlamaciDashboardDto>>>  Planlamaci(CancellationToken ct)  => Ok(ApiResponse<PlanlamaciDashboardDto>.Ok(await _svc.GetPlanlamaciAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("saha-sefi")]   public async Task<ActionResult<ApiResponse<SahaSefiDashboardDto>>>   SahaSefi(CancellationToken ct)   => Ok(ApiResponse<SahaSefiDashboardDto>.Ok(await _svc.GetSahaSefiAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("operator")]    public async Task<ActionResult<ApiResponse<OperatorDashboardDto>>>    Operator(CancellationToken ct)    => Ok(ApiResponse<OperatorDashboardDto>.Ok(await _svc.GetOperatorAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("bolum-detayi")] public async Task<ActionResult<ApiResponse<BolumDetayiDashboardDto>>> BolumDetayi([FromQuery] string? department, CancellationToken ct) => Ok(ApiResponse<BolumDetayiDashboardDto>.Ok(await _svc.GetBolumDetayiAsync(department ?? "CNC", ct), HttpContext.TraceIdentifier));
    [HttpGet("mrp")]         public async Task<ActionResult<ApiResponse<MrpDashboardDto>>>         Mrp(CancellationToken ct)         => Ok(ApiResponse<MrpDashboardDto>.Ok(await _svc.GetMrpAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("satinalma")]   public async Task<ActionResult<ApiResponse<SatinalmaDashboardDto>>>   Satinalma(CancellationToken ct)   => Ok(ApiResponse<SatinalmaDashboardDto>.Ok(await _svc.GetSatinalmaAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("fire")]        public async Task<ActionResult<ApiResponse<FireDashboardDto>>>        Fire(CancellationToken ct)        => Ok(ApiResponse<FireDashboardDto>.Ok(await _svc.GetFireAsync(ct), HttpContext.TraceIdentifier));
    [HttpGet("memnuniyet")]  public async Task<ActionResult<ApiResponse<MemnuniyetDashboardDto>>>  Memnuniyet(CancellationToken ct)  => Ok(ApiResponse<MemnuniyetDashboardDto>.Ok(await _svc.GetMemnuniyetAsync(ct), HttpContext.TraceIdentifier));
}
