using Microsoft.EntityFrameworkCore;
using ProductRealtimeDashboard.Application.Auth;
using ProductRealtimeDashboard.Application.Common;
using ProductRealtimeDashboard.Application.Persistence;
using ProductRealtimeDashboard.Domain.Entities;

namespace ProductRealtimeDashboard.Infrastructure.Security;

public class AuthService : IAuthService
{
    private readonly IAppDbContext _db;
    private readonly IPasswordHasher _hasher;
    private readonly IJwtTokenService _jwt;
    private readonly JwtOptions _opt;

    public AuthService(IAppDbContext db, IPasswordHasher hasher, IJwtTokenService jwt, Microsoft.Extensions.Options.IOptions<JwtOptions> opt)
    {
        _db = db;
        _hasher = hasher;
        _jwt = jwt;
        _opt = opt.Value;
    }

    public async Task<Result<LoginResponse>> LoginAsync(LoginRequest request, string? ip, CancellationToken ct)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email && u.IsActive, ct);
        if (user == null || !_hasher.Verify(request.Password, user.PasswordHash))
            return Result<LoginResponse>.Fail("Invalid credentials", "AUTH_INVALID");

        return await IssueTokensAsync(user, ip, ct);
    }

    public async Task<Result<LoginResponse>> RefreshAsync(string refreshToken, string? ip, CancellationToken ct)
    {
        var hash = _jwt.HashRefreshToken(refreshToken);
        var stored = await _db.RefreshTokens
            .Include(t => t.User)
            .FirstOrDefaultAsync(t => t.TokenHash == hash, ct);

        if (stored == null || stored.RevokedAt != null || stored.ExpiresAt < DateTime.UtcNow)
            return Result<LoginResponse>.Fail("Refresh token is invalid or expired", "AUTH_REFRESH_INVALID");

        // Rotate
        stored.RevokedAt = DateTime.UtcNow;
        var result = await IssueTokensAsync(stored.User, ip, ct);
        if (result.IsSuccess)
            stored.ReplacedByTokenHash = _jwt.HashRefreshToken(result.Value!.RefreshToken);
        await _db.SaveChangesAsync(ct);
        return result;
    }

    public async Task LogoutAsync(string refreshToken, CancellationToken ct)
    {
        var hash = _jwt.HashRefreshToken(refreshToken);
        var stored = await _db.RefreshTokens.FirstOrDefaultAsync(t => t.TokenHash == hash, ct);
        if (stored != null && stored.RevokedAt == null)
        {
            stored.RevokedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync(ct);
        }
    }

    private async Task<Result<LoginResponse>> IssueTokensAsync(User user, string? ip, CancellationToken ct)
    {
        var (access, expires) = _jwt.CreateAccessToken(user.Id, user.Email, user.Role.ToString());
        var refresh = _jwt.CreateRefreshToken();
        var refreshHash = _jwt.HashRefreshToken(refresh);

        _db.RefreshTokens.Add(new RefreshToken
        {
            UserId = user.Id,
            TokenHash = refreshHash,
            ExpiresAt = DateTime.UtcNow.AddDays(_opt.RefreshDays),
            CreatedByIp = ip
        });
        user.LastLoginAt = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);

        var response = new LoginResponse(
            access,
            refresh,
            expires,
            new UserInfo(user.Id, user.Email, user.FullName, user.Role));
        return Result<LoginResponse>.Ok(response);
    }
}
