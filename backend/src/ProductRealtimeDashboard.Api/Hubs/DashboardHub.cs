using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;

namespace ProductRealtimeDashboard.Api.Hubs;

[Authorize]
public class DashboardHub : Hub
{
    public Task SubscribeToFilters(object filters) =>
        Groups.AddToGroupAsync(Context.ConnectionId, "dashboard");

    public override Task OnConnectedAsync()
    {
        Groups.AddToGroupAsync(Context.ConnectionId, "dashboard");
        return base.OnConnectedAsync();
    }
}

[Authorize]
public class NotificationHub : Hub
{
    public override async Task OnConnectedAsync()
    {
        var userId = Context.User?.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value
                  ?? Context.User?.FindFirst("sub")?.Value;
        if (!string.IsNullOrEmpty(userId))
            await Groups.AddToGroupAsync(Context.ConnectionId, $"user-{userId}");
        await base.OnConnectedAsync();
    }
}

[Authorize]
public class ScanHub : Hub
{
    public Task SubscribeToScan(Guid scanId) =>
        Groups.AddToGroupAsync(Context.ConnectionId, $"scan-{scanId}");
}

[Authorize]
public class ReportHub : Hub
{
    public Task SubscribeToJob(Guid jobId) =>
        Groups.AddToGroupAsync(Context.ConnectionId, $"report-{jobId}");
}
