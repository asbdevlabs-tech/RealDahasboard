using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProductRealtimeDashboard.Application.Auth;
using ProductRealtimeDashboard.Application.Common;

namespace ProductRealtimeDashboard.Api.Controllers;

[ApiController]
[Route("api/v1/auth")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;

    public AuthController(IAuthService auth) => _auth = auth;

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<ActionResult<ApiResponse<LoginResponse>>> Login([FromBody] LoginRequest req, CancellationToken ct)
    {
        var ip = HttpContext.Connection.RemoteIpAddress?.ToString();
        var result = await _auth.LoginAsync(req, ip, ct);
        if (!result.IsSuccess)
            return Unauthorized(ApiResponse<LoginResponse>.Fail(result.ErrorCode ?? "AUTH_FAIL", result.Error ?? "Login failed", HttpContext.TraceIdentifier));
        return Ok(ApiResponse<LoginResponse>.Ok(result.Value!, HttpContext.TraceIdentifier));
    }

    [HttpPost("refresh")]
    [AllowAnonymous]
    public async Task<ActionResult<ApiResponse<LoginResponse>>> Refresh([FromBody] RefreshRequest req, CancellationToken ct)
    {
        var ip = HttpContext.Connection.RemoteIpAddress?.ToString();
        var result = await _auth.RefreshAsync(req.RefreshToken, ip, ct);
        if (!result.IsSuccess)
            return Unauthorized(ApiResponse<LoginResponse>.Fail(result.ErrorCode ?? "AUTH_FAIL", result.Error ?? "Refresh failed", HttpContext.TraceIdentifier));
        return Ok(ApiResponse<LoginResponse>.Ok(result.Value!, HttpContext.TraceIdentifier));
    }

    [HttpPost("logout")]
    [Authorize]
    public async Task<ActionResult<ApiResponse<object>>> Logout([FromBody] RefreshRequest req, CancellationToken ct)
    {
        await _auth.LogoutAsync(req.RefreshToken, ct);
        return Ok(ApiResponse<object>.Ok(new { ok = true }, HttpContext.TraceIdentifier));
    }

    [HttpGet("me")]
    [Authorize]
    public ActionResult<ApiResponse<object>> Me()
    {
        var sub = User.FindFirst("sub")?.Value;
        var email = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value
                 ?? User.FindFirst("email")?.Value;
        var role = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
        return Ok(ApiResponse<object>.Ok(new { id = sub, email, role }, HttpContext.TraceIdentifier));
    }
}
