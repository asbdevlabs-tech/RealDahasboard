using Microsoft.EntityFrameworkCore;
using ProductRealtimeDashboard.Application.Dashboards;
using ProductRealtimeDashboard.Application.Persistence;
using ProductRealtimeDashboard.Domain.Enums;

namespace ProductRealtimeDashboard.Infrastructure.Dashboards;

public class DashboardService : IDashboardService
{
    private readonly IAppDbContext _db;
    public DashboardService(IAppDbContext db) => _db = db;

    // ===== 01 YONETICI =====
    public async Task<YoneticiDashboardDto> GetYoneticiAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "yonetici").OrderByDescending(a => a.At).Take(3)
            .Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);

        // Channel summary from SalesOrders
        var byChannel = await _db.SalesOrders.GroupBy(o => o.Channel)
            .Select(g => new { Channel = g.Key, Revenue = g.Sum(x => x.Amount), Qty = g.Count() }).ToListAsync(ct);
        var totalRev = byChannel.Sum(x => x.Revenue);
        var totalQty = byChannel.Sum(x => x.Qty);

        var channels = byChannel.Select(c => new ChannelSummaryDto(
            c.Channel switch
            {
                SalesChannelType.MagazaZinciri => "Mağaza Zinciri (12)",
                SalesChannelType.Showroom => "Showroom Sipariş",
                _ => "E-Ticaret"
            },
            c.Revenue,
            c.Qty,
            c.Qty == 0 ? 0 : Math.Round(c.Revenue / c.Qty, 0),
            $"%{(totalRev == 0 ? 0 : Math.Round(c.Revenue / totalRev * 100, 0))} pay",
            c.Channel == SalesChannelType.MagazaZinciri ? "+%4" : c.Channel == SalesChannelType.Showroom ? "+%9" : "+%18"
        )).ToArray();

        var triggerSplit = new[]
        {
            new TriggerSplitDto("Mağaza", 62, "Mağaza stok yenileme (MTS)", "purple"),
            new TriggerSplitDto("Showroom", 23, "Showroom özel sipariş (MTO)", "amber"),
            new TriggerSplitDto("E-Tic.", 15, "E-Ticaret hızlı sevk (MTS)", "teal"),
        };

        var prices = await _db.Materials.Take(6).Select(m => new MaterialPriceRowDto(
            m.Name + " (" + m.Unit + ")",
            m.CurrentPrice,
            m.Price30dAgo == 0 ? 0 : Math.Round((m.CurrentPrice - m.Price30dAgo) / m.Price30dAgo * 100, 1)
        )).ToArrayAsync(ct);

        // Heatmap
        var stores = await _db.Stores.OrderBy(s => s.Code).ToListAsync(ct);
        var products = await _db.Products.OrderBy(p => p.Name).Take(8).ToListAsync(ct);
        var snaps = await _db.StoreStockSnapshots.ToListAsync(ct);
        var rows = products.Select(p => new HeatmapRowDto(p.Name,
            stores.Select(s => snaps.FirstOrDefault(x => x.ProductId == p.Id && x.StoreId == s.Id)?.CoverDays ?? 0).ToArray()
        )).ToArray();

        var topProducts = await _db.SalesOrders.GroupBy(o => o.Product.Name)
            .Select(g => new { Name = g.Key, Qty = g.Count() })
            .OrderByDescending(x => x.Qty).Take(6).ToListAsync(ct);
        var maxQ = topProducts.Max(x => (int?)x.Qty) ?? 1;
        var top = topProducts.Select(x => new TopProductDto(x.Name, "default", x.Qty, (int)Math.Round(x.Qty * 100.0 / maxQ))).ToArray();

        var npsList = await _db.NpsResponses.ToListAsync(ct);
        var npsScore = npsList.Count == 0 ? 0 : (int)Math.Round((double)(npsList.Count(n => n.Score >= 9) - npsList.Count(n => n.Score <= 6)) * 100.0 / npsList.Count);
        var openComplaints = await _db.ComplaintTickets.CountAsync(c => c.Status == ComplaintStatus.Acik || c.Status == ComplaintStatus.Inceleme, ct);

        var sat = new SatisfactionDto(npsScore, 4.6m, 2.8m, openComplaints, "Sevkiyat zamanlama puanı son 30 günde 3.9 → 4.4 — yeni rota planlaması işe yarıyor.");

        var kpis = new[]
        {
            new KpiDto("Aylık Üretim Değeri", "₺" + (totalRev / 1_000_000m).ToString("0.0") + "M", "Plan ₺4.5M", "+%6", "success", "up"),
            new KpiDto("Mağaza Sevk Hızı", "2.4 gün", "Hedef ≤ 3 gün", "−0.3", "success", "up"),
            new KpiDto("Stok Yetmeyen SKU", await StockYetmeyenSku(ct) + "", "Toplam 412 SKU", "+3 yeni", "warning", "down"),
            new KpiDto("NPS", npsScore.ToString(), "Hedef ≥ 60", "+4", "success", "up"),
            new KpiDto("Hammadde Endeksi", "114", "Yıl başı = 100", "+%14", "warning", "down"),
        };

        return new YoneticiDashboardDto(
            "HAFTA W18 · Mayıs 2026",
            DateTime.UtcNow,
            aiBriefs,
            kpis,
            channels,
            triggerSplit,
            prices,
            "Marj uyarısı — Aurora kanepe maliyeti +%9; satış fiyatı sabit. Komite önerilir.",
            new StoreHeatmapDto(stores.Select(s => s.Code).ToArray(), rows),
            top,
            sat
        );
    }

    private async Task<int> StockYetmeyenSku(CancellationToken ct) =>
        await _db.StoreStockSnapshots.Where(s => s.CoverDays <= 3).Select(s => s.ProductId).Distinct().CountAsync(ct);

    // ===== 02 FORECAST =====
    public async Task<ForecastDashboardDto> GetForecastAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "forecast").Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);
        var entries = await _db.ForecastEntries.OrderBy(f => f.Year).ThenBy(f => f.Month).ToListAsync(ct);

        var months = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara" };
        var totalsByMonth = entries.GroupBy(e => e.Month).OrderBy(g => g.Key)
            .Select(g => new { Month = g.Key, F = g.Sum(x => x.Forecast), A = g.Where(x => x.Actual.HasValue).Sum(x => x.Actual!.Value), HasA = g.Any(x => x.Actual.HasValue), L = g.Sum(x => x.LowerBand), U = g.Sum(x => x.UpperBand) }).ToList();

        var series = new ForecastSeriesDto(
            months,
            totalsByMonth.Select(t => t.F).ToArray(),
            totalsByMonth.Select(t => (int?)(t.HasA ? t.A : (int?)null)).ToArray(),
            totalsByMonth.Select(t => t.L).ToArray(),
            totalsByMonth.Select(t => t.U).ToArray()
        );

        var cats = new[] { "Yatak", "Oturma", "Yemek", "Çocuk", "Ofis", "Bahçe" };
        var heat = cats.Select(c => Enumerable.Range(1, 12).Select(m => entries.FirstOrDefault(x => x.Category == c && x.Month == m)?.Forecast ?? 0).ToArray()).ToArray();

        var sug = new[]
        {
            new AiSuggestionCardDto("Aurora kanepe", "Mayıs forecast aşağı revize — son 4 hafta zayıf trend.", "Üretimi %15 azalt", "warning"),
            new AiSuggestionCardDto("Çocuk odası", "Haziran tahmini güçlü — Anneler Günü etkisi.", "Lina çocuk seti %20 art", "success"),
            new AiSuggestionCardDto("Tokyo sehpa", "Aşırı stok — kampanya öner.", "Outlet kanalı", "info"),
            new AiSuggestionCardDto("Bahçe", "Sezona girdi — tedarikçi onayı.", "PO planı hazırla", "success"),
        };

        var events = await _db.ForecastEvents.OrderBy(e => e.Date).Select(e => new EventDto(e.Date, e.Title, e.Detail, e.ImpactPercent)).ToArrayAsync(ct);

        var kpis = new[]
        {
            new KpiDto("Mayıs Forecast", totalsByMonth.ElementAtOrDefault(4)?.F.ToString() ?? "—", "adet (toplam)", "+%6", "success", "up"),
            new KpiDto("Haziran Forecast", totalsByMonth.ElementAtOrDefault(5)?.F.ToString() ?? "—", "adet (toplam)", "+%4", "success", "up"),
            new KpiDto("Tahmin Doğruluğu", "92%", "Son 12 ay MAPE", "+1.2", "success", "up"),
            new KpiDto("Yanlış Alarm", "3", "Son 30 gün", "−1", "success", "up"),
            new KpiDto("Aktif Aksiyon", "7", "AI önerisi", "+2", "warning", "down"),
        };

        return new ForecastDashboardDto(aiBriefs, kpis, series, new SeasonalHeatmapDto(cats, months, heat), sug, events);
    }

    // ===== 03 PLANLAMACI =====
    public async Task<PlanlamaciDashboardDto> GetPlanlamaciAsync(CancellationToken ct)
    {
        var lines = await _db.Lines.OrderBy(l => l.Code).Take(8).ToListAsync(ct);
        var rng = new Random(11);
        var gantt = lines.Select(l => new GanttRowDto(l.Code,
            Enumerable.Range(0, rng.Next(1, 4)).Select(i =>
            {
                var s = rng.Next(0, 9);
                var d = rng.Next(1, 4);
                var tones = new[] { "ok", "ok", "warn", "bad", "done" };
                return new GanttBarDto($"IE-{2087 + i}-{l.Code}", s, d, tones[rng.Next(tones.Length)], "Aurora 50ad");
            }).ToArray()
        )).ToArray();

        var conflicts = new[]
        {
            new ConflictDto("CNC-B kapasite aşımı", "13:00-15:00 arası 3 iş emri çakışıyor", "Kritik", "Yeniden sırala"),
            new ConflictDto("Boya hattı bekleme", "Lake palette 28 birim, cila kapasite %93", "Yüksek", "Buffer aç"),
            new ConflictDto("Edge bant tükeniyor", "Yedek 2 saat içinde", "Orta", "Sipariş ver"),
            new ConflictDto("Operatör eksik", "V2'de döşeme operatörü 1 eksik", "Orta", "Geçici görev"),
            new ConflictDto("Acil sipariş", "Tokyo sehpa 50 adet — Bornova", "Bilgi", "Plana al"),
        };

        var whatif = new WhatIfPanelDto(
            "Mevcut: 7 iş emri sırada, 2 çakışma, OEE %78",
            "Önerilen: Aurora kanepe önceliğe alınınca 1 çakışma, OEE %84",
            "AI: %6 OEE artışı, gecikme riski %8 → %3"
        );

        var queue = new[]
        {
            new StoreReplenishmentDto("İST·BŞH", "Aurora 3'lü gri", 12, "KRİTİK", "Bugün sevk"),
            new StoreReplenishmentDto("İST·KDK", "Lina yemek masası", 4, "ACİL", "Yarın"),
            new StoreReplenishmentDto("ANK·ÇNK", "Soho yatak başlığı", 3, "ACİL", "Yarın"),
            new StoreReplenishmentDto("İZM·BRN", "Vega berjer", 6, "Normal", "Hafta sonu"),
            new StoreReplenishmentDto("BRS·NLF", "Berlin TV", 2, "Normal", "Pzt"),
        };

        var kpis = new[]
        {
            new KpiDto("Açık İş Emri", "47", "Bugün için", "+3", "warning", "down"),
            new KpiDto("Çakışma", "2", "Çözülmesi gerek", "−1", "success", "up"),
            new KpiDto("Gecikme Riski", "3 sipariş", "Termin yaklaşıyor", "+1", "warning", "down"),
            new KpiDto("Kapasite Kullanımı", "84%", "Hedef ≥ 80%", "+2", "success", "up"),
        };

        return new PlanlamaciDashboardDto(kpis, gantt, conflicts, whatif, queue);
    }

    // ===== 04 SAHA SEFI =====
    public async Task<SahaSefiDashboardDto> GetSahaSefiAsync(CancellationToken ct)
    {
        var lines = await _db.Lines.OrderBy(l => l.Code).ToListAsync(ct);
        var lineCards = lines.Select(l => new LineCardDto(l.Code, l.Name, l.Department, l.Status.ToString(), l.StatusReason, l.EfficiencyPercent, (int)l.EfficiencyPercent)).ToArray();

        var buffers = await _db.BufferStates.ToListAsync(ct);
        var bufferRows = buffers.Select(b => new BufferRowDto(b.Stage, b.Capacity, b.CurrentLevel, b.Zone.ToString(), b.Zone == BufferZone.Asiri ? "Darboğaz!" : null)).ToArray();

        var issues = await _db.IssueEvents.Where(i => !i.Resolved).OrderBy(i => i.At).ToListAsync(ct);
        var issueCards = issues.Select(i => new IssueCardDto(i.Title, i.Detail ?? "", i.Severity.ToString(), i.MinutesOpen, "Müdahale et")).ToArray();

        var avgEff = lines.Any() ? lines.Average(l => l.EfficiencyPercent) : 0;
        var kpis = new[]
        {
            new KpiDto("Aktif Hat", lines.Count(l => l.Status == LineStatus.Calisir).ToString() + "/" + lines.Count, "Genel", "0", "success", "up"),
            new KpiDto("Ortalama OEE", Math.Round(avgEff, 0) + "%", "Tüm hatlar", "+2", "success", "up"),
            new KpiDto("Açık Andon", issues.Count.ToString(), issues.Count(i => i.Severity == Severity.Kritik) + " kritik", "+1", "destructive", "down"),
            new KpiDto("Bugün Üretim", "2.840 ad", "Plan 3.000", "−5%", "warning", "down"),
        };

        return new SahaSefiDashboardDto(kpis, lineCards, bufferRows, issueCards);
    }

    // ===== 05 OPERATOR =====
    public async Task<OperatorDashboardDto> GetOperatorAsync(CancellationToken ct)
    {
        var op = await _db.Operators.FirstOrDefaultAsync(ct);
        var active = await _db.Operations.Include(o => o.ProductionOrder).ThenInclude(p => p.Product).Where(o => o.Status == OperationStatus.Calisir).FirstOrDefaultAsync(ct);
        var queue = await _db.Operations.Include(o => o.ProductionOrder).ThenInclude(p => p.Product).Where(o => o.Status == OperationStatus.Sirada).Take(4).ToListAsync(ct);

        var activeJob = active != null
            ? new OperatorActiveJobDto(active.ProductionOrder.Code, active.ProductionOrder.Product.Name, active.Name, active.Done, active.Total, active.Total == 0 ? 0 : active.Done * 100 / active.Total)
            : new OperatorActiveJobDto("—", "Görev yok", "—", 0, 0, 0);

        var materials = new[]
        {
            new OperatorMaterialDto("Sunta 18mm", "OK", "120 m² stoklu"),
            new OperatorMaterialDto("MDF Lake", "OK", "Yan rafta"),
            new OperatorMaterialDto("Metal ayak", "Düşük", "8 set kaldı"),
            new OperatorMaterialDto("Vidalama seti", "OK", null),
        };

        var queueDtos = queue.Select(q => new OperatorQueueDto(q.ProductionOrder.Code, q.ProductionOrder.Product.Name, q.PlannedStart.ToString("HH:mm"), q.ProductionOrder.Priority.ToString())).ToArray();

        var perf = new OperatorPerfDto(48, 46, 95.8m, 3, "Bugün hız ortalamanın %12 üstünde — devam!");

        return new OperatorDashboardDto(
            "Hoş geldin, " + (op?.FullName ?? "Operatör"),
            op?.AvatarInitials ?? "OP",
            DateTime.Now.ToString("HH:mm"),
            activeJob,
            materials,
            queueDtos,
            perf
        );
    }

    // ===== 06 BOLUM DETAYI =====
    public async Task<BolumDetayiDashboardDto> GetBolumDetayiAsync(string department, CancellationToken ct)
    {
        var dept = string.IsNullOrEmpty(department) ? "CNC" : department;
        var snaps = await _db.OeeSnapshots.Where(o => o.Department == dept).ToListAsync(ct);

        var avA = snaps.Any() ? snaps.Average(s => s.Availability) : 0;
        var avP = snaps.Any() ? snaps.Average(s => s.Performance) : 0;
        var avQ = snaps.Any() ? snaps.Average(s => s.Quality) : 0;
        var avO = snaps.Any() ? snaps.Average(s => s.Oee) : 0;

        var oee = new[]
        {
            new KpiDto("Availability", Math.Round(avA, 0) + "%", "Hedef ≥ 90", "+1", "success", "up"),
            new KpiDto("Performance", Math.Round(avP, 0) + "%", "Hedef ≥ 90", "0", "success", "up"),
            new KpiDto("Quality", Math.Round(avQ, 0) + "%", "Hedef ≥ 95", "+1", "success", "up"),
            new KpiDto("OEE", Math.Round(avO, 0) + "%", "Hedef ≥ 80", "+2", "success", "up"),
        };

        var shifts = snaps.GroupBy(s => s.ShiftCode).Select(g => new ShiftRowDto(g.Key, Math.Round(g.Average(x => x.Oee), 0), g.Sum(x => x.GoodCount))).OrderBy(s => s.Code).ToArray();

        var lines = await _db.Lines.Where(l => l.Department == dept).ToListAsync(ct);
        var machines = lines.Select(l => new MachineHealthDto(l.Code, l.EfficiencyPercent, l.Status.ToString(), l.StatusReason)).ToArray();

        var rejects = new[]
        {
            new RejectReasonDto("Yanlış kesim", 14, 38),
            new RejectReasonDto("Kenar sıyırma", 9, 25),
            new RejectReasonDto("Boyut sapma", 7, 19),
            new RejectReasonDto("Yüzey çizik", 6, 16),
            new RejectReasonDto("Diğer", 1, 2),
        };

        var operatorRows = (await _db.Operators.Take(6).ToListAsync(ct))
            .Select((o, i) => new OperatorRowDto(o.FullName, 84 + i, 200 + i * 15, 95 + i * 0.3m, i)).ToArray();

        var fireMaliyet = new[]
        {
            new KpiDto("Bugün Fire", "%2.4", "Hedef ≤ %2.5", "−0.1", "success", "up"),
            new KpiDto("Maliyet (TL)", "₺3.200", "Bu vardiya", "+₺200", "warning", "down"),
            new KpiDto("Ay Toplam", "%2.1", "Aylık ortalama", "0", "success", "up"),
            new KpiDto("Geri Kazanım", "₺1.040", "Reuse", "+₺120", "success", "up"),
        };

        return new BolumDetayiDashboardDto(dept, new[] { "CNC", "Edge", "Boya", "Lake", "Döşeme", "Montaj" }, oee, shifts, machines, rejects, operatorRows, fireMaliyet);
    }

    // ===== 07 MRP =====
    public async Task<MrpDashboardDto> GetMrpAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "mrp").Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);

        var mats = await _db.Materials.ToListAsync(ct);
        var meters = mats.Select(m =>
        {
            string tone = m.CurrentStock < m.MinStock ? "destructive" : m.CurrentStock < m.ReorderPoint ? "warning" : m.CurrentStock > m.MaxStock * 0.9m ? "success" : "muted";
            return new StockMeterRowDto(m.Name, m.Unit, m.MinStock, m.MaxStock, m.ReorderPoint, m.CurrentStock, tone);
        }).ToArray();

        var sugs = await _db.MrpSuggestions.Include(s => s.Material).Include(s => s.SuggestedSupplier).ToListAsync(ct);
        var sugDtos = sugs.Select(s => new MrpSuggestionDto(s.Material.Name, s.SuggestedQty, s.Material.Unit, s.EstimatedAmount, s.SuggestedSupplier.Name, s.Reason)).ToArray();
        var totalAmt = sugs.Sum(s => s.EstimatedAmount);

        var aCount = mats.Count(m => m.AbcClass == AbcClass.A);
        var bCount = mats.Count(m => m.AbcClass == AbcClass.B);
        var cCount = mats.Count(m => m.AbcClass == AbcClass.C);
        var aValue = mats.Where(m => m.AbcClass == AbcClass.A).Sum(m => m.CurrentStock * m.CurrentPrice);
        var bValue = mats.Where(m => m.AbcClass == AbcClass.B).Sum(m => m.CurrentStock * m.CurrentPrice);
        var cValue = mats.Where(m => m.AbcClass == AbcClass.C).Sum(m => m.CurrentStock * m.CurrentPrice);

        var aging = await _db.AgingItems.ToListAsync(ct);
        var matLookup = mats.ToDictionary(m => m.Id);
        var agingDtos = aging.Select(a => new AgingItemDto(matLookup.TryGetValue(a.MaterialId, out var m) ? m.Name : "—", a.AgeDays, a.Quantity, a.Value, a.SuggestedAction)).ToArray();

        var totalStock = mats.Sum(m => m.CurrentStock * m.CurrentPrice);
        var underMin = mats.Count(m => m.CurrentStock < m.MinStock);
        var reorderCount = mats.Count(m => m.CurrentStock <= m.ReorderPoint);
        var agingTotal = aging.Sum(a => a.Value);

        var kpis = new[]
        {
            new KpiDto("Min Altı", underMin + "", "kritik malzeme", underMin > 3 ? "+" + (underMin - 3) : "0", "destructive", "down"),
            new KpiDto("Reorder Sırası", reorderCount + "", "ROP'a yaklaşıyor", "+2", "warning", "down"),
            new KpiDto("Toplam Stok", "₺" + (totalStock / 1_000_000m).ToString("0.0") + "M", "Mevcut değer", "0", "info", "up"),
            new KpiDto("Stok Devir", "4.2×", "Yıllık", "+0.3", "success", "up"),
            new KpiDto("Aging Stok", "₺" + Math.Round(agingTotal / 1000m, 0) + "K", aging.Count + " kalem", "0", "warning", "down"),
        };

        return new MrpDashboardDto(aiBriefs, kpis, meters, sugDtos, new AbcSummaryDto(aCount, bCount, cCount, aValue, bValue, cValue), agingDtos);
    }

    // ===== 08 SATINALMA =====
    public async Task<SatinalmaDashboardDto> GetSatinalmaAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "satinalma").Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);
        var pos = await _db.PurchaseOrders.Include(p => p.Supplier).Include(p => p.Material).ToListAsync(ct);

        var stages = new[] { PurchaseOrderStatus.Talep, PurchaseOrderStatus.Onayda, PurchaseOrderStatus.Gonderildi, PurchaseOrderStatus.Yolda, PurchaseOrderStatus.Teslim };
        var funnel = stages.Select(s => new PoFunnelDto(s.ToString(), pos.Count(p => p.Status == s), pos.Where(p => p.Status == s).Sum(p => p.TotalAmount))).ToArray();

        var late = pos.Where(p => p.Status == PurchaseOrderStatus.Geciken)
            .Select(p => new LatePoDto(p.Code, p.Supplier.Name, p.Material.Name, p.DaysLate ?? 0, p.TotalAmount)).ToArray();

        var suppliers = await _db.Suppliers.OrderByDescending(s => s.OnTimeDeliveryPercent).Take(5)
            .Select(s => new SupplierScorecardDto(s.Name, s.Category, s.Grade.ToString(), s.OnTimeDeliveryPercent, s.QualityPercent)).ToArrayAsync(ct);

        var snaps = await _db.MaterialPriceSnapshots.OrderBy(s => s.Timestamp).ToListAsync(ct);
        var mats = await _db.Materials.Take(7).ToListAsync(ct);
        var trends = mats.Select(m => new MaterialPriceTrendDto(
            m.Name, m.Unit,
            snaps.Where(s => s.MaterialId == m.Id).Select(s => s.Price).TakeLast(30).ToArray()
        )).ToArray();

        var openCount = pos.Count(p => p.Status != PurchaseOrderStatus.Teslim);
        var lateCount = pos.Count(p => p.Status == PurchaseOrderStatus.Geciken);
        var pending = pos.Count(p => p.Status == PurchaseOrderStatus.Onayda);
        var onTime = pos.Count(p => p.Status == PurchaseOrderStatus.Teslim);
        var activeSup = await _db.Suppliers.CountAsync(s => s.IsActive, ct);

        var kpis = new[]
        {
            new KpiDto("Açık PO", openCount + "", "İşlemde", "+2", "info", "up"),
            new KpiDto("Geciken", lateCount + "", "Aksiyon gerek", lateCount > 0 ? "+" + lateCount : "0", "destructive", "down"),
            new KpiDto("Onayda", pending + "", "Bekliyor", "0", "warning", "down"),
            new KpiDto("Zamanında", onTime + "", "Bu ay teslim", "+1", "success", "up"),
            new KpiDto("Aktif Tedarikçi", activeSup + "", "Toplam ağ", "0", "info", "up"),
        };

        return new SatinalmaDashboardDto(aiBriefs, kpis, funnel, late, suppliers, trends);
    }

    // ===== 09 FIRE =====
    public async Task<FireDashboardDto> GetFireAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "fire").Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);
        var scraps = await _db.ScrapEvents.ToListAsync(ct);

        var byChannel = scraps.GroupBy(s => s.Channel).Select(g => new ScrapByChannelDto(
            g.Key.ToString(),
            Math.Round(g.Sum(x => x.Quantity) * 100m / Math.Max(scraps.Count, 1), 1),
            g.Sum(x => x.Cost),
            g.Select(x => x.Source).Distinct().Take(3).ToArray()
        )).ToArray();

        var byCat = scraps.GroupBy(s => s.Category).Select(g => new ScrapCategoryDto(
            g.Key,
            Math.Round(g.Sum(x => x.Quantity) * 100m / Math.Max(scraps.Sum(s => s.Quantity), 1), 1),
            g.Sum(x => x.Cost)
        )).ToArray();

        var months = new[] { "Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara" };
        var rng = new Random(13);
        var series = new FireSeriesDto(months,
            Enumerable.Range(0, 12).Select(_ => Math.Round((decimal)(rng.NextDouble() * 1.5 + 2), 1)).ToArray(),
            Enumerable.Range(0, 12).Select(_ => Math.Round((decimal)(rng.NextDouble() * 1.2 + 2), 1)).ToArray(),
            Enumerable.Range(0, 12).Select(_ => Math.Round((decimal)(rng.NextDouble() * 0.8 + 1.5), 1)).ToArray(),
            2.8m
        );

        var topSku = scraps.GroupBy(s => s.ProductName ?? "—").Select(g => new TopScrapSkuDto(
            g.Key, g.Count(), g.Sum(x => x.Cost), Math.Round(g.Sum(x => x.Cost) * 100m / Math.Max(scraps.Sum(s => s.Cost), 1m), 1)
        )).OrderByDescending(x => x.Cost).Take(8).ToArray();

        var totalCost = scraps.Sum(s => s.Cost);
        var totalRecov = scraps.Sum(s => s.RecoveredValue);
        var firePercent = scraps.Any() ? Math.Round(scraps.Sum(s => s.Quantity) / Math.Max(scraps.Count, 1), 1) : 0;
        var worstChannel = byChannel.OrderByDescending(c => c.Percent).FirstOrDefault()?.Channel ?? "—";

        var kpis = new[]
        {
            new KpiDto("Toplam Fire", "%" + firePercent, "30 gün", "+0.2", "warning", "down"),
            new KpiDto("Maliyet", "₺" + Math.Round(totalCost / 1000m, 0) + "K", "Toplam", "+12K", "destructive", "down"),
            new KpiDto("Geri Kazanım", "₺" + Math.Round(totalRecov / 1000m, 0) + "K", "Reuse + outlet", "+5K", "success", "up"),
            new KpiDto("Net", "₺" + Math.Round((totalCost - totalRecov) / 1000m, 0) + "K", "Net kayıp", "+7K", "warning", "down"),
            new KpiDto("En Kötü Kanal", worstChannel, "Fire oranı", "0", "warning", "down"),
        };

        return new FireDashboardDto(aiBriefs, kpis, byChannel, byCat, series, topSku);
    }

    // ===== 10 MEMNUNIYET =====
    public async Task<MemnuniyetDashboardDto> GetMemnuniyetAsync(CancellationToken ct)
    {
        var aiBriefs = await _db.AiSuggestions.Where(a => a.Section == "memnuniyet").Select(a => new AiBriefDto(a.Title, a.Body, a.Action)).ToArrayAsync(ct);

        var nps = await _db.NpsResponses.ToListAsync(ct);
        var pro = nps.Count(n => n.Score >= 9);
        var pas = nps.Count(n => n.Score >= 7 && n.Score <= 8);
        var det = nps.Count(n => n.Score <= 6);
        var score = nps.Count == 0 ? 0 : (int)Math.Round((double)(pro - det) * 100.0 / nps.Count);

        var npsByChannel = nps.GroupBy(n => n.Channel).Select(g =>
        {
            var p = g.Count(n => n.Score >= 9);
            var d = g.Count(n => n.Score <= 6);
            return new NpsByChannelDto(g.Key.ToString(), g.Any() ? (int)Math.Round((double)(p - d) * 100.0 / g.Count()) : 0);
        }).ToArray();

        var complaints = await _db.ComplaintTickets.ToListAsync(ct);
        var openCnt = complaints.Count(c => c.Status == ComplaintStatus.Acik);
        var critical = complaints.Count(c => c.Severity == Severity.Kritik);
        var resolved = complaints.Count(c => c.Status == ComplaintStatus.Cozuldu);

        var sshSummary = new[]
        {
            new KpiDto("Açık Ticket", openCnt + "", "Toplam", "+1", "warning", "down"),
            new KpiDto("Kritik", critical + "", "Öncelikli", "0", "destructive", "down"),
            new KpiDto("Bu Ay Çözülen", resolved + "", "Toplam ticket", "+8", "success", "up"),
            new KpiDto("Ort. Çözüm Süresi", "2.4 gün", "Hedef ≤ 3", "−0.4", "success", "up"),
        };

        var cats = complaints.GroupBy(c => c.Category).Select(g => new ComplaintCategoryDto(g.Key, g.Count(), Math.Round(g.Count() * 100m / Math.Max(complaints.Count, 1), 0))).ToArray();

        var reviews = await _db.CustomerReviews.OrderByDescending(r => r.At).Take(4)
            .Select(r => new ReviewDto(r.CustomerName, r.Stars, r.Comment, r.ProductName, r.At, r.Source)).ToArrayAsync(ct);

        var returns = await _db.ReturnReasons.OrderByDescending(r => r.Count)
            .Select(r => new ReturnReasonDto(r.Reason, r.Count, r.Percent)).ToArrayAsync(ct);

        var prods = await _db.Products.ToListAsync(ct);
        var compMap = prods.Take(6).Select(p => new ProductComplaintDto(
            p.Name,
            complaints.Count(c => c.ProductName == p.Name),
            new Random(p.Code.GetHashCode()).Next(1, 8),
            new Random(p.Name.GetHashCode()).Next(20, 80)
        )).ToArray();

        var kpis = new[]
        {
            new KpiDto("NPS", score + "", "Hedef ≥ 60", "+4", "success", "up"),
            new KpiDto("Ortalama Puan", "4.6", "Google + TY", "+0.1", "success", "up"),
            new KpiDto("Açık Ticket", openCnt + "", "SSH", "+1", "warning", "down"),
            new KpiDto("İade Oranı", "%2.8", "Hedef ≤ %3", "−0.2", "success", "up"),
            new KpiDto("Tepki Süresi", "1.2 sa", "Ortalama yanıt", "−0.3", "success", "up"),
        };

        return new MemnuniyetDashboardDto(aiBriefs, kpis, new NpsBreakdownDto(score, pro, pas, det, nps.Count), npsByChannel, sshSummary, cats, reviews, returns, compMap);
    }
}
