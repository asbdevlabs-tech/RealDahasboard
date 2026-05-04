using Microsoft.EntityFrameworkCore;
using ProductRealtimeDashboard.Application.Auth;
using ProductRealtimeDashboard.Domain.Entities;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Infrastructure.Persistence.Seed;

public static class InitialSeed
{
    public static async Task RunAsync(AppDbContext db, IPasswordHasher hasher, CancellationToken ct = default)
    {
        if (!await db.Users.AnyAsync(ct))
        {
            db.Users.AddRange(
                new User { Email = "admin@productrealtimedashboard.local", FullName = "System Admin", PasswordHash = hasher.Hash("Admin123!"), Role = UserRole.Admin, IsActive = true },
                new User { Email = "analyst@productrealtimedashboard.local", FullName = "Demo Analyst", PasswordHash = hasher.Hash("Analyst123!"), Role = UserRole.Analyst, IsActive = true },
                new User { Email = "viewer@productrealtimedashboard.local", FullName = "Demo Viewer", PasswordHash = hasher.Hash("Viewer123!"), Role = UserRole.Viewer, IsActive = true });
            await db.SaveChangesAsync(ct);
        }

        if (await db.Stores.AnyAsync(ct)) return;

        // ===== STORES (8 mağaza, heatmap'tekiler) =====
        var stores = new[]
        {
            new Store { Code = "İST·BŞH", Name = "Bahçeşehir", City = "İstanbul", Region = "Marmara" },
            new Store { Code = "İST·KDK", Name = "Kadıköy", City = "İstanbul", Region = "Marmara" },
            new Store { Code = "İST·MAL", Name = "Maltepe", City = "İstanbul", Region = "Marmara" },
            new Store { Code = "ANK·ÇNK", Name = "Çankaya", City = "Ankara", Region = "İç Anadolu" },
            new Store { Code = "İZM·BRN", Name = "Bornova", City = "İzmir", Region = "Ege" },
            new Store { Code = "BRS·NLF", Name = "Nilüfer", City = "Bursa", Region = "Marmara" },
            new Store { Code = "ANT·KNY", Name = "Konyaaltı", City = "Antalya", Region = "Akdeniz" },
            new Store { Code = "ESK·OSM", Name = "Osmangazi", City = "Eskişehir", Region = "İç Anadolu" },
        };
        db.Stores.AddRange(stores);
        await db.SaveChangesAsync(ct);

        // ===== PRODUCTS (8 SKU) =====
        var products = new[]
        {
            new Product { Code = "AURORA-3", Name = "Aurora 3'lü kanepe", Category = "Oturma", DefaultVariant = "gri", Price = 15800 },
            new Product { Code = "SOHO-YB", Name = "Soho yatak başlığı", Category = "Yatak", DefaultVariant = "bej", Price = 4200 },
            new Product { Code = "LINA-YM", Name = "Lina yemek masası", Category = "Yemek", DefaultVariant = "160cm", Price = 8400 },
            new Product { Code = "BERLIN-TV", Name = "Berlin TV ünitesi", Category = "Oturma", DefaultVariant = "220cm", Price = 6200 },
            new Product { Code = "MILANO-3K", Name = "Milano gardırop 3K", Category = "Yatak", DefaultVariant = "ceviz", Price = 12800 },
            new Product { Code = "TOKYO-YS", Name = "Tokyo yan sehpa", Category = "Oturma", DefaultVariant = "siyah", Price = 1800 },
            new Product { Code = "VEGA-BJ", Name = "Vega berjer kanepe", Category = "Oturma", DefaultVariant = "krem", Price = 7200 },
            new Product { Code = "ROMA-CM", Name = "Roma çalışma masası", Category = "Ofis", DefaultVariant = "meşe", Price = 3900 },
        };
        db.Products.AddRange(products);
        await db.SaveChangesAsync(ct);

        // ===== STORE STOCK SNAPSHOT (heatmap data: 8 SKU × 8 store) =====
        // Aurora gri / Soho başlığı / Lina masa / Berlin TV / Milano / Tokyo / Vega / Roma
        int[,] cover = new[,]
        {
            { 2, 5, 14, 7, 4, 12, 22, 35 },
            { 11, 8, 6, 14, 20, 13, 15, 24 },
            { 6, 4, 1, 8, 11, 18, 15, 9 },
            { 21, 14, 22, 13, 30, 25, 13, 20 },
            { 14, 7, 11, 14, 8, 14, 21, 13 },
            { 40, 35, 30, 22, 42, 38, 25, 50 },
            { 6, 7, 11, 4, 8, 13, 14, 9 },
            { 11, 14, 6, 13, 15, 8, 13, 7 },
        };
        var snapshots = new List<StoreStockSnapshot>();
        for (int i = 0; i < products.Length; i++)
            for (int j = 0; j < stores.Length; j++)
                snapshots.Add(new StoreStockSnapshot
                {
                    Timestamp = DateTime.UtcNow,
                    ProductId = products[i].Id,
                    StoreId = stores[j].Id,
                    OnHand = cover[i, j] * 2,
                    WeeklySalesAvg = 12,
                    CoverDays = cover[i, j],
                });
        db.StoreStockSnapshots.AddRange(snapshots);

        // ===== SALES ORDERS (Nisan kanal başına özet) =====
        // Yönetici dashboardundaki kanal kırılımı: Mağaza ₺2.6M / Showroom ₺980K / E-Ticaret ₺640K
        var rng = new Random(42);
        var orders = new List<SalesOrder>();
        for (int i = 0; i < 1847; i++) orders.Add(NewSale(rng, products, stores, SalesChannelType.MagazaZinciri, OrderTriggerType.Mts));
        for (int i = 0; i < 312; i++) orders.Add(NewSale(rng, products, stores, SalesChannelType.Showroom, OrderTriggerType.Mto));
        for (int i = 0; i < 893; i++) orders.Add(NewSale(rng, products, stores, SalesChannelType.ETicaret, OrderTriggerType.Mts));
        db.SalesOrders.AddRange(orders);
        await db.SaveChangesAsync(ct);

        // ===== LINES (9 hat, Saha Şefi dashboard'undakiler) =====
        var lines = new[]
        {
            new Line { Code = "EBT-01", Name = "Ebatlama", Department = "Kesim", Status = LineStatus.Calisir, CapacityPerHour = 80, EfficiencyPercent = 91 },
            new Line { Code = "CNC-A", Name = "CNC-A", Department = "CNC", Status = LineStatus.Calisir, CapacityPerHour = 60, EfficiencyPercent = 88 },
            new Line { Code = "CNC-B", Name = "CNC-B", Department = "CNC", Status = LineStatus.Yavas, CapacityPerHour = 60, EfficiencyPercent = 72, StatusReason = "Yedek bant tükendi" },
            new Line { Code = "EDGE-01", Name = "Kenar Bantlama", Department = "Edge", Status = LineStatus.Calisir, CapacityPerHour = 100, EfficiencyPercent = 94 },
            new Line { Code = "BOY-01", Name = "Boya Hattı", Department = "Boya", Status = LineStatus.Calisir, CapacityPerHour = 40, EfficiencyPercent = 86 },
            new Line { Code = "LAK-01", Name = "Lake/Cila", Department = "Boya", Status = LineStatus.Dururdu, CapacityPerHour = 30, EfficiencyPercent = 0, StatusReason = "Robot kolu ariza · BAK-04 ekibi yolda" },
            new Line { Code = "DOS-01", Name = "Döşeme", Department = "Döşeme", Status = LineStatus.Calisir, CapacityPerHour = 25, EfficiencyPercent = 89 },
            new Line { Code = "MNT-01", Name = "Montaj", Department = "Montaj", Status = LineStatus.Calisir, CapacityPerHour = 50, EfficiencyPercent = 92 },
            new Line { Code = "PCK-01", Name = "Paketleme", Department = "Paketleme", Status = LineStatus.Calisir, CapacityPerHour = 70, EfficiencyPercent = 96 },
        };
        db.Lines.AddRange(lines);
        await db.SaveChangesAsync(ct);

        // ===== OPERATORS =====
        var operators = new[]
        {
            new Operator { Code = "OP-01", FullName = "Murat Demir", AvatarInitials = "MD", AssignedLineId = lines[1].Id, SkillsCsv = "cnc,edge" },
            new Operator { Code = "OP-02", FullName = "Selin Kaya", AvatarInitials = "SK", AssignedLineId = lines[3].Id, SkillsCsv = "edge" },
            new Operator { Code = "OP-03", FullName = "Hasan Aksoy", AvatarInitials = "HA", AssignedLineId = lines[6].Id, SkillsCsv = "döşeme" },
            new Operator { Code = "OP-04", FullName = "Ayşe Tunç", AvatarInitials = "AT", AssignedLineId = lines[7].Id, SkillsCsv = "montaj" },
            new Operator { Code = "OP-05", FullName = "Emre Polat", AvatarInitials = "EP", AssignedLineId = lines[4].Id, SkillsCsv = "boya,lake" },
            new Operator { Code = "OP-06", FullName = "Deniz Aydın", AvatarInitials = "DA", AssignedLineId = lines[1].Id, SkillsCsv = "cnc" },
        };
        db.Operators.AddRange(operators);
        await db.SaveChangesAsync(ct);

        // ===== PRODUCTION ORDERS =====
        var po = new[]
        {
            new ProductionOrder { Code = "IE-2087-01", ProductId = products[0].Id, Quantity = 50, Status = ProductionOrderStatus.Uretiyor, PlannedStart = DateTime.UtcNow.AddHours(-2), PlannedEnd = DateTime.UtcNow.AddHours(4), ActualStart = DateTime.UtcNow.AddHours(-2), StoreCode = "İST·BŞH", Priority = Severity.Yuksek },
            new ProductionOrder { Code = "IE-2087-02", ProductId = products[2].Id, Quantity = 30, Status = ProductionOrderStatus.Planlandi, PlannedStart = DateTime.UtcNow.AddHours(2), PlannedEnd = DateTime.UtcNow.AddHours(7), Priority = Severity.Orta },
            new ProductionOrder { Code = "IE-2087-03", ProductId = products[1].Id, Quantity = 80, Status = ProductionOrderStatus.Hazirlik, PlannedStart = DateTime.UtcNow.AddHours(1), PlannedEnd = DateTime.UtcNow.AddHours(6), Priority = Severity.Dusuk },
            new ProductionOrder { Code = "IE-2087-04", ProductId = products[3].Id, Quantity = 40, Status = ProductionOrderStatus.Planlandi, PlannedStart = DateTime.UtcNow.AddHours(4), PlannedEnd = DateTime.UtcNow.AddHours(9), Priority = Severity.Orta },
        };
        db.ProductionOrders.AddRange(po);
        await db.SaveChangesAsync(ct);

        // Operations for active PO (operator dashboard data)
        db.Operations.AddRange(
            new Operation { ProductionOrderId = po[0].Id, LineId = lines[1].Id, OperatorId = operators[0].Id, Name = "CNC freze", Sequence = 1, Status = OperationStatus.Calisir, PlannedStart = DateTime.UtcNow.AddHours(-2), PlannedEnd = DateTime.UtcNow.AddHours(2), ActualStart = DateTime.UtcNow.AddHours(-2), Total = 50, Done = 28 },
            new Operation { ProductionOrderId = po[0].Id, LineId = lines[3].Id, Name = "Kenar bantlama", Sequence = 2, Status = OperationStatus.Sirada, PlannedStart = DateTime.UtcNow.AddHours(2), PlannedEnd = DateTime.UtcNow.AddHours(4), Total = 50, Done = 0 }
        );

        // ===== OEE Snapshots (last 7 days × 9 lines × 3 shifts) =====
        var oeeSnapshots = new List<OeeSnapshot>();
        var rngOee = new Random(7);
        for (int d = 0; d < 7; d++)
        {
            foreach (var line in lines)
            {
                foreach (var shift in new[] { "V1", "V2", "V3" })
                {
                    var av = 88m + (decimal)(rngOee.NextDouble() * 8 - 4);
                    var pe = 90m + (decimal)(rngOee.NextDouble() * 8 - 4);
                    var qu = 96m + (decimal)(rngOee.NextDouble() * 4 - 2);
                    oeeSnapshots.Add(new OeeSnapshot
                    {
                        Timestamp = DateTime.UtcNow.AddDays(-d).AddHours(8),
                        LineId = line.Id,
                        Department = line.Department,
                        ShiftCode = shift,
                        Availability = av,
                        Performance = pe,
                        Quality = qu,
                        Oee = Math.Round(av * pe * qu / 10000m, 2),
                        GoodCount = 200 + rngOee.Next(50),
                        ScrapCount = rngOee.Next(8),
                    });
                }
            }
        }
        db.OeeSnapshots.AddRange(oeeSnapshots);

        // ===== Issues (Saha Şefi dashboard) =====
        db.IssueEvents.AddRange(
            new IssueEvent { At = DateTime.UtcNow.AddMinutes(-12), LineId = lines[5].Id, Title = "Lake hattı durdu", Detail = "Robot kolu — bakım ekibi yolda", Severity = Severity.Kritik, MinutesOpen = 12 },
            new IssueEvent { At = DateTime.UtcNow.AddMinutes(-34), LineId = lines[2].Id, Title = "CNC-B bant tükendi", Detail = "Yedek bant yarım saat içinde gelmeli", Severity = Severity.Yuksek, MinutesOpen = 34 },
            new IssueEvent { At = DateTime.UtcNow.AddMinutes(-58), LineId = lines[6].Id, Title = "Döşeme — kumaş eksik", Detail = "Mavi şönil 6m gerekiyor", Severity = Severity.Orta, MinutesOpen = 58 },
            new IssueEvent { At = DateTime.UtcNow.AddHours(-3), LineId = lines[4].Id, Title = "Boya kabini sıcaklık ↑", Detail = "Hedef 22°C, ölçüm 28°C", Severity = Severity.Dusuk, Resolved = true }
        );

        // Buffer states (Saha Şefi)
        db.BufferStates.AddRange(
            new BufferState { Timestamp = DateTime.UtcNow, Stage = "Ebatlama → CNC", Capacity = 80, CurrentLevel = 12, Zone = BufferZone.Normal },
            new BufferState { Timestamp = DateTime.UtcNow, Stage = "CNC → Edge", Capacity = 60, CurrentLevel = 48, Zone = BufferZone.Bol },
            new BufferState { Timestamp = DateTime.UtcNow, Stage = "Edge → Boya", Capacity = 50, CurrentLevel = 8, Zone = BufferZone.Dusuk },
            new BufferState { Timestamp = DateTime.UtcNow, Stage = "Boya → Lake (DARBOĞAZ)", Capacity = 30, CurrentLevel = 28, Zone = BufferZone.Asiri },
            new BufferState { Timestamp = DateTime.UtcNow, Stage = "Lake → Montaj", Capacity = 40, CurrentLevel = 18, Zone = BufferZone.Normal }
        );

        // ===== MATERIALS (hammadde fiyat + MRP stok) =====
        var materials = new[]
        {
            new Material { Code = "M-SUNGER", Name = "Sünger", Unit = "kg", AbcClass = AbcClass.A, MinStock = 200, MaxStock = 1500, ReorderPoint = 400, CurrentStock = 320, CurrentPrice = 142, Price30dAgo = 124 },
            new Material { Code = "M-SUNTA18", Name = "Sunta 18mm", Unit = "m²", AbcClass = AbcClass.A, MinStock = 800, MaxStock = 5000, ReorderPoint = 1500, CurrentStock = 1240, CurrentPrice = 238, Price30dAgo = 220 },
            new Material { Code = "M-SONIL", Name = "Kumaş şönil", Unit = "m", AbcClass = AbcClass.B, MinStock = 300, MaxStock = 2000, ReorderPoint = 600, CurrentStock = 980, CurrentPrice = 186, Price30dAgo = 190 },
            new Material { Code = "M-MDFLAKE", Name = "MDF Lake", Unit = "m²", AbcClass = AbcClass.A, MinStock = 200, MaxStock = 1200, ReorderPoint = 400, CurrentStock = 180, CurrentPrice = 412, Price30dAgo = 388 },
            new Material { Code = "M-METAL", Name = "Metal ayak", Unit = "set", AbcClass = AbcClass.B, MinStock = 100, MaxStock = 800, ReorderPoint = 250, CurrentStock = 540, CurrentPrice = 85, Price30dAgo = 84 },
            new Material { Code = "M-YAY", Name = "Yatak yayı", Unit = "set", AbcClass = AbcClass.A, MinStock = 80, MaxStock = 500, ReorderPoint = 150, CurrentStock = 95, CurrentPrice = 520, Price30dAgo = 500 },
            new Material { Code = "M-DERIK", Name = "Suni deri kahve", Unit = "m", AbcClass = AbcClass.C, MinStock = 50, MaxStock = 400, ReorderPoint = 100, CurrentStock = 28, CurrentPrice = 240, Price30dAgo = 235 },
        };
        db.Materials.AddRange(materials);
        await db.SaveChangesAsync(ct);

        // 30 günlük fiyat snapshot
        var priceSnaps = new List<MaterialPriceSnapshot>();
        var rngP = new Random(11);
        foreach (var m in materials)
            for (int d = 30; d >= 0; d--)
            {
                var trend = (m.CurrentPrice - m.Price30dAgo) * (decimal)(30 - d) / 30m + m.Price30dAgo;
                priceSnaps.Add(new MaterialPriceSnapshot { Timestamp = DateTime.UtcNow.AddDays(-d), MaterialId = m.Id, Price = trend + (decimal)(rngP.NextDouble() * 4 - 2) });
            }
        db.MaterialPriceSnapshots.AddRange(priceSnaps);

        // ===== SUPPLIERS =====
        var suppliers = new[]
        {
            new Supplier { Code = "SUP-001", Name = "Sünger A.Ş.", Category = "sünger", Grade = SupplierGrade.A, OnTimeDeliveryPercent = 96, QualityPercent = 98.4m, PaymentTermsDays = 60, IsActive = true },
            new Supplier { Code = "SUP-002", Name = "Anadolu Sunta", Category = "sunta", Grade = SupplierGrade.A, OnTimeDeliveryPercent = 92, QualityPercent = 97.1m, PaymentTermsDays = 45, IsActive = true },
            new Supplier { Code = "SUP-003", Name = "Şönil Tekstil Ltd.", Category = "kumaş", Grade = SupplierGrade.B, OnTimeDeliveryPercent = 84, QualityPercent = 94.5m, PaymentTermsDays = 30, IsActive = true },
            new Supplier { Code = "SUP-004", Name = "Pembe MDF", Category = "MDF", Grade = SupplierGrade.A, OnTimeDeliveryPercent = 95, QualityPercent = 98.0m, PaymentTermsDays = 45, IsActive = true },
            new Supplier { Code = "SUP-005", Name = "Metal Ayak Sanayi", Category = "metal", Grade = SupplierGrade.B, OnTimeDeliveryPercent = 88, QualityPercent = 95.0m, PaymentTermsDays = 30, IsActive = true },
            new Supplier { Code = "SUP-006", Name = "Doğu Yay", Category = "yay", Grade = SupplierGrade.C, OnTimeDeliveryPercent = 76, QualityPercent = 89.8m, PaymentTermsDays = 30, IsActive = true },
        };
        db.Suppliers.AddRange(suppliers);
        await db.SaveChangesAsync(ct);

        // PURCHASE ORDERS (funnel)
        db.PurchaseOrders.AddRange(
            new PurchaseOrder { Code = "PO-2026-0411", SupplierId = suppliers[0].Id, MaterialId = materials[0].Id, Quantity = 800, TotalAmount = 113600, OrderedAt = DateTime.UtcNow.AddDays(-5), PromisedAt = DateTime.UtcNow.AddDays(2), Status = PurchaseOrderStatus.Yolda },
            new PurchaseOrder { Code = "PO-2026-0410", SupplierId = suppliers[3].Id, MaterialId = materials[3].Id, Quantity = 200, TotalAmount = 82400, OrderedAt = DateTime.UtcNow.AddDays(-7), PromisedAt = DateTime.UtcNow.AddDays(-1), Status = PurchaseOrderStatus.Geciken, DaysLate = 1 },
            new PurchaseOrder { Code = "PO-2026-0408", SupplierId = suppliers[5].Id, MaterialId = materials[5].Id, Quantity = 100, TotalAmount = 52000, OrderedAt = DateTime.UtcNow.AddDays(-10), PromisedAt = DateTime.UtcNow.AddDays(-3), Status = PurchaseOrderStatus.Geciken, DaysLate = 3 },
            new PurchaseOrder { Code = "PO-2026-0405", SupplierId = suppliers[2].Id, MaterialId = materials[2].Id, Quantity = 600, TotalAmount = 111600, OrderedAt = DateTime.UtcNow.AddDays(-2), PromisedAt = DateTime.UtcNow.AddDays(5), Status = PurchaseOrderStatus.Onayda },
            new PurchaseOrder { Code = "PO-2026-0403", SupplierId = suppliers[1].Id, MaterialId = materials[1].Id, Quantity = 1500, TotalAmount = 357000, OrderedAt = DateTime.UtcNow.AddDays(-1), PromisedAt = DateTime.UtcNow.AddDays(7), Status = PurchaseOrderStatus.Talep },
            new PurchaseOrder { Code = "PO-2026-0398", SupplierId = suppliers[4].Id, MaterialId = materials[4].Id, Quantity = 200, TotalAmount = 17000, OrderedAt = DateTime.UtcNow.AddDays(-12), PromisedAt = DateTime.UtcNow.AddDays(-5), ReceivedAt = DateTime.UtcNow.AddDays(-5), Status = PurchaseOrderStatus.Teslim }
        );

        // MRP suggestions
        db.MrpSuggestions.AddRange(
            new MrpSuggestion { MaterialId = materials[0].Id, SuggestedQty = 600, EstimatedAmount = 85200, SuggestedSupplierId = suppliers[0].Id, Reason = "ROP altında — 14 gün kaldı" },
            new MrpSuggestion { MaterialId = materials[3].Id, SuggestedQty = 250, EstimatedAmount = 103000, SuggestedSupplierId = suppliers[3].Id, Reason = "Min stok altında" },
            new MrpSuggestion { MaterialId = materials[5].Id, SuggestedQty = 80, EstimatedAmount = 41600, SuggestedSupplierId = suppliers[5].Id, Reason = "Kritik — 5 gün stok" },
            new MrpSuggestion { MaterialId = materials[6].Id, SuggestedQty = 100, EstimatedAmount = 24000, SuggestedSupplierId = suppliers[2].Id, Reason = "Min altı" },
            new MrpSuggestion { MaterialId = materials[1].Id, SuggestedQty = 1500, EstimatedAmount = 357000, SuggestedSupplierId = suppliers[1].Id, Reason = "Sezon planı" }
        );

        db.AgingItems.AddRange(
            new AgingItem { MaterialId = materials[6].Id, AgeDays = 124, Quantity = 28, Value = 6720, SuggestedAction = "Indirimli outlet kanalına aktar" },
            new AgingItem { MaterialId = materials[2].Id, AgeDays = 88, Quantity = 60, Value = 11160, SuggestedAction = "Showroom için yeni varyant öner" },
            new AgingItem { MaterialId = materials[4].Id, AgeDays = 62, Quantity = 110, Value = 9350, SuggestedAction = "Standart varyantta kullanım planı" },
            new AgingItem { MaterialId = materials[1].Id, AgeDays = 45, Quantity = 240, Value = 57120, SuggestedAction = "Aurora seri üretimine yönlendir" }
        );

        db.ForwardContracts.AddRange(
            new ForwardContract { SupplierId = suppliers[0].Id, MaterialId = materials[0].Id, Price = 138, Quantity = 5000, ValidFrom = DateTime.UtcNow, ValidTo = DateTime.UtcNow.AddMonths(6) }
        );

        // ===== FORECAST =====
        var categories = new[] { "Yatak", "Oturma", "Yemek", "Çocuk", "Ofis", "Bahçe" };
        var rngF = new Random(99);
        var forecasts = new List<ForecastEntry>();
        var year = DateTime.UtcNow.Year;
        for (int m = 1; m <= 12; m++)
            foreach (var cat in categories)
            {
                var f = 800 + rngF.Next(400);
                var actual = m <= 4 ? (int?)(f + rngF.Next(-60, 80)) : null;
                forecasts.Add(new ForecastEntry { Year = year, Month = m, Category = cat, Forecast = f, Actual = actual, LowerBand = f - 80, UpperBand = f + 90 });
            }
        db.ForecastEntries.AddRange(forecasts);

        db.ForecastEvents.AddRange(
            new ForecastEvent { Date = new DateTime(year, 5, 15), Title = "Anneler Günü kampanyası", Detail = "Mağazaya özel %15", ImpactPercent = 12 },
            new ForecastEvent { Date = new DateTime(year, 11, 27), Title = "Black Friday", Detail = "Tüm kanal", ImpactPercent = 35 },
            new ForecastEvent { Date = new DateTime(year, 8, 30), Title = "Yaz outlet", Detail = "Şubeler arası transfer", ImpactPercent = 8 }
        );

        // ===== AI SUGGESTIONS =====
        db.AiSuggestions.AddRange(
            new AiSuggestion { Section = "yonetici", Title = "Aurora 3'lü kanepe gri stoku 2 günde bitiyor", Body = "Bahçeşehir mağazasında son 4 hafta haftalık 12 adet hareket, mevcut 6 adet. Bugün önceliğe alınmalı.", Action = "Üretim sırasını güncelle" },
            new AiSuggestion { Section = "yonetici", Title = "Sünger fiyatı +%14 arttı", Body = "Son 30 günde fiyat 124 → 142. Hedef marj korunmak isteniyorsa fiyatlandırma komitesi bu hafta toplanmalı." },
            new AiSuggestion { Section = "yonetici", Title = "Soho yatak başlığı iadesi %4.2'ye çıktı", Body = "Kalite ekibi nedenini araştırıyor — kumaş partisi şüpheli." },
            new AiSuggestion { Section = "forecast", Title = "Mayıs çocuk odası talebi tahminin %15 altında", Body = "Geçen yıl Anneler Günü ile başlayan yükseliş bu yıl gecikmiş — kampanya planı önerilir." },
            new AiSuggestion { Section = "mrp", Title = "Kritik 5 malzeme reorder seviyesinde", Body = "Sünger, MDF Lake, Yatak Yayı, Suni deri için MRP öneri listesi hazır. Toplam ₺206K." },
            new AiSuggestion { Section = "satinalma", Title = "Sünger A.Ş. 6 ay forward önerisi", Body = "Spot fiyat 142, forward 138. Yıllık 5K kg tüketim için ₺20K tasarruf." },
            new AiSuggestion { Section = "fire", Title = "Boya hattında %2.4 fire — hedef üstü", Body = "Geçen ay 1.8'di. Yüksek nem + sıcaklık birleşimi şüpheli." }
        );

        // ===== SCRAP EVENTS =====
        var rngS = new Random(31);
        var scraps = new List<ScrapEvent>();
        for (int i = 0; i < 60; i++)
            scraps.Add(new ScrapEvent
            {
                At = DateTime.UtcNow.AddDays(-rngS.Next(60)).AddHours(-rngS.Next(24)),
                Category = new[] { "Kesim", "Boya", "Döşeme", "Montaj" }[rngS.Next(4)],
                Source = new[] { "Yanlış kesim", "Renk eşleşmedi", "Dikiş hatası", "Çizik", "Eksik parça" }[rngS.Next(5)],
                ProductId = products[rngS.Next(products.Length)].Id,
                ProductName = products[rngS.Next(products.Length)].Name,
                Channel = (SalesChannelType)rngS.Next(3),
                Quantity = rngS.Next(1, 8),
                Unit = "adet",
                Cost = rngS.Next(200, 1500),
                RecoveredValue = rngS.Next(0, 400),
                RootCause = "kalite/proses",
            });
        db.ScrapEvents.AddRange(scraps);

        // ===== COMPLAINTS =====
        var complaintCats = new[] { "Teslimat", "Kalite", "Montaj", "Garanti" };
        for (int i = 0; i < 28; i++)
            db.ComplaintTickets.Add(new ComplaintTicket
            {
                Code = $"SSH-{1000 + i}",
                At = DateTime.UtcNow.AddDays(-rngS.Next(30)),
                CustomerName = new[] { "Ahmet Y.", "Beyza K.", "Caner D.", "Deniz S.", "Esra M.", "Fatih T.", "Gizem V." }[rngS.Next(7)],
                StoreCode = stores[rngS.Next(stores.Length)].Code,
                ProductName = products[rngS.Next(products.Length)].Name,
                Category = complaintCats[rngS.Next(complaintCats.Length)],
                Severity = (Severity)rngS.Next(5),
                Status = (ComplaintStatus)rngS.Next(4),
                AgeDays = rngS.Next(0, 14),
            });

        // NPS responses
        for (int i = 0; i < 412; i++)
            db.NpsResponses.Add(new NpsResponse
            {
                At = DateTime.UtcNow.AddDays(-rngS.Next(90)),
                Channel = (SalesChannelType)rngS.Next(3),
                Score = Math.Min(10, Math.Max(0, 7 + rngS.Next(-3, 4))),
            });

        db.ReturnReasons.AddRange(
            new ReturnReason { Reason = "Renk farkı", Count = 18, Percent = 32 },
            new ReturnReason { Reason = "Hasarlı teslim", Count = 12, Percent = 21 },
            new ReturnReason { Reason = "Boyut uyuşmazlığı", Count = 9, Percent = 16 },
            new ReturnReason { Reason = "Kalite beklentisi", Count = 7, Percent = 12 },
            new ReturnReason { Reason = "Geç teslim", Count = 5, Percent = 9 },
            new ReturnReason { Reason = "Müşteri vazgeçti", Count = 4, Percent = 7 },
            new ReturnReason { Reason = "Diğer", Count = 2, Percent = 3 }
        );

        db.CustomerReviews.AddRange(
            new CustomerReview { CustomerName = "Ayşe K.", At = DateTime.UtcNow.AddDays(-3), Stars = 5, Comment = "Aurora kanepe çok rahat, montaj ekibi çok kibardı.", ProductName = "Aurora 3'lü kanepe", Source = "Google" },
            new CustomerReview { CustomerName = "Mehmet B.", At = DateTime.UtcNow.AddDays(-5), Stars = 4, Comment = "Lina masa güzel ama teslim 2 gün gecikti.", ProductName = "Lina yemek masası", Source = "Trendyol" },
            new CustomerReview { CustomerName = "Selma D.", At = DateTime.UtcNow.AddDays(-7), Stars = 3, Comment = "Soho yatak başlığı renk gerçekten farklı görünüyor.", ProductName = "Soho yatak başlığı", Source = "Google" },
            new CustomerReview { CustomerName = "Hasan T.", At = DateTime.UtcNow.AddDays(-10), Stars = 5, Comment = "Sandalie ekibi profesyonel çalıştı.", ProductName = "Vega berjer kanepe", Source = "Google" }
        );

        await db.SaveChangesAsync(ct);
    }

    private static SalesOrder NewSale(Random rng, Product[] products, Store[] stores, SalesChannelType ch, OrderTriggerType trig)
    {
        var p = products[rng.Next(products.Length)];
        return new SalesOrder
        {
            OrderNumber = $"S-{rng.Next(100000, 999999)}",
            OrderedAt = DateTime.UtcNow.AddDays(-rng.Next(28)),
            StoreId = ch == SalesChannelType.MagazaZinciri ? stores[rng.Next(stores.Length)].Id : null,
            Channel = ch,
            Trigger = trig,
            ProductId = p.Id,
            Quantity = 1,
            Variant = p.DefaultVariant,
            Amount = p.Price * (decimal)(0.85 + rng.NextDouble() * 0.3),
        };
    }
}
