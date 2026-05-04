using Hangfire.Dashboard;

namespace ProductRealtimeDashboard.Api.Filters;

public class HangfireDashboardAuthFilter : IDashboardAuthorizationFilter
{
    public bool Authorize(DashboardContext context)
    {
        var http = context.GetHttpContext();
        return http.User?.Identity?.IsAuthenticated == true &&
               http.User.IsInRole("Admin");
    }
}
