using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Application.Auth;

public record LoginRequest(string Email, string Password);

public record LoginResponse(
    string AccessToken,
    string RefreshToken,
    DateTime AccessTokenExpiresAt,
    UserInfo User);

public record UserInfo(Guid Id, string Email, string FullName, UserRole Role);

public record RefreshRequest(string RefreshToken);
