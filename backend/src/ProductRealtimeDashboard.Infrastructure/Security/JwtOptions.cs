namespace ProductRealtimeDashboard.Infrastructure.Security;

public class JwtOptions
{
    public string Issuer { get; set; } = "ProductRealtimeDashboard";
    public string Audience { get; set; } = "ProductRealtimeDashboard.Client";
    public string Secret { get; set; } = default!;
    public int AccessMinutes { get; set; } = 60;
    public int RefreshDays { get; set; } = 7;
}
