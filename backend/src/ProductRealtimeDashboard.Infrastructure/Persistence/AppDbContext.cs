using Microsoft.EntityFrameworkCore;
using ProductRealtimeDashboard.Application.Persistence;
using ProductRealtimeDashboard.Domain.Entities;

namespace ProductRealtimeDashboard.Infrastructure.Persistence;

public class AppDbContext : DbContext, IAppDbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    public DbSet<Store> Stores => Set<Store>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<SalesOrder> SalesOrders => Set<SalesOrder>();
    public DbSet<StoreStockSnapshot> StoreStockSnapshots => Set<StoreStockSnapshot>();

    public DbSet<Line> Lines => Set<Line>();
    public DbSet<Operator> Operators => Set<Operator>();
    public DbSet<ProductionOrder> ProductionOrders => Set<ProductionOrder>();
    public DbSet<Operation> Operations => Set<Operation>();
    public DbSet<OeeSnapshot> OeeSnapshots => Set<OeeSnapshot>();
    public DbSet<IssueEvent> IssueEvents => Set<IssueEvent>();
    public DbSet<BufferState> BufferStates => Set<BufferState>();

    public DbSet<Material> Materials => Set<Material>();
    public DbSet<MaterialPriceSnapshot> MaterialPriceSnapshots => Set<MaterialPriceSnapshot>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<PurchaseOrder> PurchaseOrders => Set<PurchaseOrder>();
    public DbSet<MrpSuggestion> MrpSuggestions => Set<MrpSuggestion>();
    public DbSet<AgingItem> AgingItems => Set<AgingItem>();
    public DbSet<ForwardContract> ForwardContracts => Set<ForwardContract>();

    public DbSet<ForecastEntry> ForecastEntries => Set<ForecastEntry>();
    public DbSet<ForecastEvent> ForecastEvents => Set<ForecastEvent>();
    public DbSet<AiSuggestion> AiSuggestions => Set<AiSuggestion>();

    public DbSet<ScrapEvent> ScrapEvents => Set<ScrapEvent>();
    public DbSet<ComplaintTicket> ComplaintTickets => Set<ComplaintTicket>();
    public DbSet<NpsResponse> NpsResponses => Set<NpsResponse>();
    public DbSet<ReturnReason> ReturnReasons => Set<ReturnReason>();
    public DbSet<CustomerReview> CustomerReviews => Set<CustomerReview>();

    protected override void OnModelCreating(ModelBuilder mb)
    {
        base.OnModelCreating(mb);

        mb.Entity<User>(b =>
        {
            b.HasKey(x => x.Id);
            b.HasIndex(x => x.Email).IsUnique();
            b.Property(x => x.Email).HasMaxLength(256).IsRequired();
            b.Property(x => x.FullName).HasMaxLength(256).IsRequired();
            b.Property(x => x.PasswordHash).HasMaxLength(512).IsRequired();
            b.Property(x => x.Role).HasConversion<string>().HasMaxLength(32);
        });

        mb.Entity<RefreshToken>(b =>
        {
            b.HasKey(x => x.Id);
            b.HasIndex(x => x.TokenHash).IsUnique();
            b.HasOne(x => x.User).WithMany(u => u.RefreshTokens).HasForeignKey(x => x.UserId);
            b.Property(x => x.TokenHash).HasMaxLength(512).IsRequired();
        });

        mb.Entity<Store>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32).IsRequired(); b.Property(x => x.Name).HasMaxLength(128); b.Property(x => x.City).HasMaxLength(64); b.Property(x => x.Region).HasMaxLength(64); });
        mb.Entity<Product>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(64).IsRequired(); b.Property(x => x.Name).HasMaxLength(256); b.Property(x => x.Category).HasMaxLength(64); b.Property(x => x.DefaultVariant).HasMaxLength(64); b.Property(x => x.Price).HasPrecision(12, 2); });
        mb.Entity<SalesOrder>(b =>
        {
            b.Property(x => x.OrderNumber).HasMaxLength(64).IsRequired();
            b.Property(x => x.Channel).HasConversion<string>().HasMaxLength(32);
            b.Property(x => x.Trigger).HasConversion<string>().HasMaxLength(8);
            b.Property(x => x.Variant).HasMaxLength(64);
            b.Property(x => x.Amount).HasPrecision(14, 2);
            b.HasOne(x => x.Store).WithMany().HasForeignKey(x => x.StoreId);
            b.HasOne(x => x.Product).WithMany().HasForeignKey(x => x.ProductId);
        });
        mb.Entity<StoreStockSnapshot>(b => { b.HasKey(x => new { x.Timestamp, x.Id }); });

        mb.Entity<Line>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32).IsRequired(); b.Property(x => x.Name).HasMaxLength(128); b.Property(x => x.Department).HasMaxLength(64); b.Property(x => x.Status).HasConversion<string>().HasMaxLength(16); b.Property(x => x.StatusReason).HasMaxLength(256); b.Property(x => x.EfficiencyPercent).HasPrecision(5, 2); });
        mb.Entity<Operator>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32).IsRequired(); b.Property(x => x.FullName).HasMaxLength(128); b.Property(x => x.SkillsCsv).HasMaxLength(256); b.Property(x => x.AvatarInitials).HasMaxLength(8); });
        mb.Entity<ProductionOrder>(b =>
        {
            b.HasIndex(x => x.Code).IsUnique();
            b.Property(x => x.Code).HasMaxLength(32).IsRequired();
            b.Property(x => x.Status).HasConversion<string>().HasMaxLength(16);
            b.Property(x => x.Priority).HasConversion<string>().HasMaxLength(16);
            b.Property(x => x.StoreCode).HasMaxLength(32);
            b.HasOne(x => x.Product).WithMany().HasForeignKey(x => x.ProductId);
        });
        mb.Entity<Operation>(b =>
        {
            b.Property(x => x.Status).HasConversion<string>().HasMaxLength(16);
            b.Property(x => x.Name).HasMaxLength(128);
            b.HasOne(x => x.ProductionOrder).WithMany().HasForeignKey(x => x.ProductionOrderId);
            b.HasOne(x => x.Line).WithMany().HasForeignKey(x => x.LineId);
        });
        mb.Entity<OeeSnapshot>(b =>
        {
            b.HasKey(x => new { x.Timestamp, x.Id });
            b.Property(x => x.Department).HasMaxLength(64);
            b.Property(x => x.ShiftCode).HasMaxLength(8);
            b.Property(x => x.Availability).HasPrecision(5, 2);
            b.Property(x => x.Performance).HasPrecision(5, 2);
            b.Property(x => x.Quality).HasPrecision(5, 2);
            b.Property(x => x.Oee).HasPrecision(5, 2);
        });
        mb.Entity<IssueEvent>(b => { b.Property(x => x.Title).HasMaxLength(256); b.Property(x => x.Detail).HasMaxLength(2000); b.Property(x => x.AssignedTo).HasMaxLength(128); b.Property(x => x.Severity).HasConversion<string>().HasMaxLength(16); });
        mb.Entity<BufferState>(b => { b.HasKey(x => new { x.Timestamp, x.Id }); b.Property(x => x.Stage).HasMaxLength(128); b.Property(x => x.Zone).HasConversion<string>().HasMaxLength(16); });

        mb.Entity<Material>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32).IsRequired(); b.Property(x => x.Name).HasMaxLength(128); b.Property(x => x.Unit).HasMaxLength(16); b.Property(x => x.AbcClass).HasConversion<string>().HasMaxLength(2); b.Property(x => x.MinStock).HasPrecision(14, 2); b.Property(x => x.MaxStock).HasPrecision(14, 2); b.Property(x => x.ReorderPoint).HasPrecision(14, 2); b.Property(x => x.CurrentStock).HasPrecision(14, 2); b.Property(x => x.CurrentPrice).HasPrecision(12, 2); b.Property(x => x.Price30dAgo).HasPrecision(12, 2); });
        mb.Entity<MaterialPriceSnapshot>(b => { b.HasKey(x => new { x.Timestamp, x.Id }); b.Property(x => x.Price).HasPrecision(12, 2); });
        mb.Entity<Supplier>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32).IsRequired(); b.Property(x => x.Name).HasMaxLength(128); b.Property(x => x.Category).HasMaxLength(64); b.Property(x => x.Grade).HasConversion<string>().HasMaxLength(2); b.Property(x => x.OnTimeDeliveryPercent).HasPrecision(5, 2); b.Property(x => x.QualityPercent).HasPrecision(5, 2); b.Property(x => x.PaymentTermsDays).HasPrecision(5, 0); });
        mb.Entity<PurchaseOrder>(b =>
        {
            b.HasIndex(x => x.Code).IsUnique();
            b.Property(x => x.Code).HasMaxLength(32).IsRequired();
            b.Property(x => x.Status).HasConversion<string>().HasMaxLength(16);
            b.Property(x => x.Quantity).HasPrecision(14, 2);
            b.Property(x => x.TotalAmount).HasPrecision(14, 2);
            b.HasOne(x => x.Supplier).WithMany().HasForeignKey(x => x.SupplierId);
            b.HasOne(x => x.Material).WithMany().HasForeignKey(x => x.MaterialId);
        });
        mb.Entity<MrpSuggestion>(b =>
        {
            b.Property(x => x.Reason).HasMaxLength(512);
            b.Property(x => x.SuggestedQty).HasPrecision(14, 2);
            b.Property(x => x.EstimatedAmount).HasPrecision(14, 2);
            b.HasOne(x => x.Material).WithMany().HasForeignKey(x => x.MaterialId);
            b.HasOne(x => x.SuggestedSupplier).WithMany().HasForeignKey(x => x.SuggestedSupplierId);
        });
        mb.Entity<AgingItem>(b => { b.Property(x => x.SuggestedAction).HasMaxLength(256); b.Property(x => x.Quantity).HasPrecision(14, 2); b.Property(x => x.Value).HasPrecision(14, 2); });
        mb.Entity<ForwardContract>(b => { b.Property(x => x.Price).HasPrecision(12, 2); b.Property(x => x.Quantity).HasPrecision(14, 2); });

        mb.Entity<ForecastEntry>(b => { b.HasIndex(x => new { x.Year, x.Month, x.Category }); b.Property(x => x.Category).HasMaxLength(64); });
        mb.Entity<ForecastEvent>(b => { b.Property(x => x.Title).HasMaxLength(128); b.Property(x => x.Detail).HasMaxLength(512); b.Property(x => x.ImpactPercent).HasPrecision(6, 2); });
        mb.Entity<AiSuggestion>(b => { b.Property(x => x.Section).HasMaxLength(32); b.Property(x => x.Title).HasMaxLength(256); b.Property(x => x.Body).HasMaxLength(2000); b.Property(x => x.Action).HasMaxLength(256); });

        mb.Entity<ScrapEvent>(b => { b.Property(x => x.Category).HasMaxLength(64); b.Property(x => x.Source).HasMaxLength(128); b.Property(x => x.ProductName).HasMaxLength(256); b.Property(x => x.Channel).HasConversion<string>().HasMaxLength(16); b.Property(x => x.Unit).HasMaxLength(16); b.Property(x => x.Quantity).HasPrecision(14, 2); b.Property(x => x.Cost).HasPrecision(14, 2); b.Property(x => x.RecoveredValue).HasPrecision(14, 2); b.Property(x => x.RootCause).HasMaxLength(512); });
        mb.Entity<ComplaintTicket>(b => { b.HasIndex(x => x.Code).IsUnique(); b.Property(x => x.Code).HasMaxLength(32); b.Property(x => x.CustomerName).HasMaxLength(256); b.Property(x => x.StoreCode).HasMaxLength(32); b.Property(x => x.ProductName).HasMaxLength(256); b.Property(x => x.Category).HasMaxLength(64); b.Property(x => x.Severity).HasConversion<string>().HasMaxLength(16); b.Property(x => x.Status).HasConversion<string>().HasMaxLength(16); b.Property(x => x.Resolution).HasMaxLength(2000); });
        mb.Entity<NpsResponse>(b => { b.HasKey(x => x.Id); b.Property(x => x.Channel).HasConversion<string>().HasMaxLength(16); b.Property(x => x.Comment).HasMaxLength(2000); });
        mb.Entity<ReturnReason>(b => { b.HasKey(x => x.Id); b.Property(x => x.Reason).HasMaxLength(256); b.Property(x => x.Percent).HasPrecision(5, 2); });
        mb.Entity<CustomerReview>(b => { b.HasKey(x => x.Id); b.Property(x => x.CustomerName).HasMaxLength(256); b.Property(x => x.Comment).HasMaxLength(2000); b.Property(x => x.ProductName).HasMaxLength(256); b.Property(x => x.Source).HasMaxLength(64); });
    }
}
