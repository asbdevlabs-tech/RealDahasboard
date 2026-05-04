using ProductRealtimeDashboard.Application.Common;

namespace ProductRealtimeDashboard.Application.Auth;

public interface IAuthService
{
    Task<Result<LoginResponse>> LoginAsync(LoginRequest request, string? ip, CancellationToken ct);
    Task<Result<LoginResponse>> RefreshAsync(string refreshToken, string? ip, CancellationToken ct);
    Task LogoutAsync(string refreshToken, CancellationToken ct);
}

public interface IPasswordHasher
{
    string Hash(string password);
    bool Verify(string password, string hash);
}

public interface IJwtTokenService
{
    (string Token, DateTime ExpiresAt) CreateAccessToken(Guid userId, string email, string role);
    string CreateRefreshToken();
    string HashRefreshToken(string token);
}
