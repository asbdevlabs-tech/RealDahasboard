using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ProductRealtimeDashboard.Application.Auth;
using ProductRealtimeDashboard.Application.Dashboards;
using ProductRealtimeDashboard.Application.Persistence;
using ProductRealtimeDashboard.Infrastructure.Dashboards;
using ProductRealtimeDashboard.Infrastructure.Persistence;
using ProductRealtimeDashboard.Infrastructure.Security;

namespace ProductRealtimeDashboard.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
        var conn = config.GetConnectionString("Default")
            ?? throw new InvalidOperationException("ConnectionStrings:Default not configured");

        services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(conn));
        services.AddScoped<IAppDbContext>(sp => sp.GetRequiredService<AppDbContext>());

        services.Configure<JwtOptions>(config.GetSection("Jwt"));
        services.AddSingleton<IJwtTokenService, JwtTokenService>();
        services.AddSingleton<IPasswordHasher, BCryptPasswordHasher>();
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IDashboardService, DashboardService>();

        return services;
    }
}
