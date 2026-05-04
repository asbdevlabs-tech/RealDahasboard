# ProductRealtimeDashboard

Real-Time Risk Monitoring & Reporting Platform.

> Reference build prompt: `C:\Users\Enis\Downloads\securecontext-claude-code-prompt.md`
> (project is the same system, renamed from SecureContext to ProductRealtimeDashboard)

## Stack

- **Backend** — .NET 8/10 Web API · EF Core · PostgreSQL 16 + TimescaleDB · SignalR · MediatR · Hangfire · QuestPDF · ClosedXML · MailKit · Serilog
- **Frontend** — React 18 · TypeScript · Vite · TailwindCSS · Recharts · TanStack Query · Zustand · @microsoft/signalr · axios · sonner
- **DevOps** — Docker Compose · `.env`

## Quick start

```bash
git clone <repo> productrealtimedashboard && cd productrealtimedashboard
cp .env.example .env

# Full stack
docker compose up --build

# Or developer mode
docker compose up -d postgres
cd backend && dotnet run --project src/ProductRealtimeDashboard.Api
cd frontend && npm install && npm run dev
```

URLs:

- App: http://localhost:5173
- API + Swagger: http://localhost:5000/swagger
- Hangfire: http://localhost:5000/hangfire (Admin only)

## Build phases

| Phase | Scope | Status |
|---|---|---|
| 0 | Repo & skeleton + Docker | ✅ |
| 1 | Backend core: Auth + Hangfire + SignalR skeleton + Swagger | 🚧 |
| 2 | Domain endpoints + Seed + TimescaleDB aggregation | ⏳ |
| 3 | Real-time layer | ⏳ |
| 4 | Frontend skeleton + Auth + AppShell | ⏳ |
| 5 | Dashboard pages | ⏳ |
| 6 | Vulnerabilities/Assets/Scans/Compliance/Integrations/Admin | ⏳ |
| 7 | Reporting engine | ⏳ |
| 8 | Polish & production-ready | ⏳ |
