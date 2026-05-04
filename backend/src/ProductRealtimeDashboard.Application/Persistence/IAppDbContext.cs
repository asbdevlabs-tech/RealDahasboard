using Microsoft.EntityFrameworkCore;
using ProductRealtimeDashboard.Domain.Entities;

namespace ProductRealtimeDashboard.Application.Persistence;

public interface IAppDbContext
{
    DbSet<User> Users { get; }
    DbSet<RefreshToken> RefreshTokens { get; }

    DbSet<Store> Stores { get; }
    DbSet<Product> Products { get; }
    DbSet<SalesOrder> SalesOrders { get; }
    DbSet<StoreStockSnapshot> StoreStockSnapshots { get; }

    DbSet<Line> Lines { get; }
    DbSet<Operator> Operators { get; }
    DbSet<ProductionOrder> ProductionOrders { get; }
    DbSet<Operation> Operations { get; }
    DbSet<OeeSnapshot> OeeSnapshots { get; }
    DbSet<IssueEvent> IssueEvents { get; }
    DbSet<BufferState> BufferStates { get; }

    DbSet<Material> Materials { get; }
    DbSet<MaterialPriceSnapshot> MaterialPriceSnapshots { get; }
    DbSet<Supplier> Suppliers { get; }
    DbSet<PurchaseOrder> PurchaseOrders { get; }
    DbSet<MrpSuggestion> MrpSuggestions { get; }
    DbSet<AgingItem> AgingItems { get; }
    DbSet<ForwardContract> ForwardContracts { get; }

    DbSet<ForecastEntry> ForecastEntries { get; }
    DbSet<ForecastEvent> ForecastEvents { get; }
    DbSet<AiSuggestion> AiSuggestions { get; }

    DbSet<ScrapEvent> ScrapEvents { get; }
    DbSet<ComplaintTicket> ComplaintTickets { get; }
    DbSet<NpsResponse> NpsResponses { get; }
    DbSet<ReturnReason> ReturnReasons { get; }
    DbSet<CustomerReview> CustomerReviews { get; }

    Task<int> SaveChangesAsync(CancellationToken ct = default);
}
