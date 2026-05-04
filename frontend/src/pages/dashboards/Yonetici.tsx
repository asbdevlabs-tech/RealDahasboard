import { Sparkles, TrendingUp, TrendingDown } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { cn } from '@/lib/cn';
import { fetchYonetici } from '@/api/endpoints/dashboards';
import type { YoneticiDashboardDto } from '@/types/dashboards';

function gunRengi(g: number): string {
  if (g <= 3) return 'bg-destructive/30 text-destructive border-destructive/40';
  if (g <= 7) return 'bg-warning/25 text-warning border-warning/40';
  if (g <= 14) return 'bg-warning/15 text-warning/80 border-warning/20';
  if (g <= 21) return 'bg-muted/40 text-muted-foreground border-border';
  if (g <= 30) return 'bg-success/10 text-success/80 border-success/20';
  return 'bg-success/20 text-success border-success/40';
}

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
};

const triggerColorClass: Record<string, string> = {
  purple: 'bg-purple-500/80',
  amber: 'bg-amber-500/80',
  teal: 'bg-teal-500/80',
};

function formatRevenue(value: number): string {
  if (value >= 1_000_000) return `₺${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `₺${Math.round(value / 1_000)}K`;
  return `₺${value.toFixed(0)}`;
}

function formatPriceDelta(d: number): string {
  const sign = d > 0 ? '+' : d < 0 ? '−' : '';
  return `${sign}%${Math.abs(d)}`;
}

export default function Yonetici() {
  const { data, isLoading, error } = useQuery<YoneticiDashboardDto>({
    queryKey: ['dashboard', 'yonetici'],
    queryFn: fetchYonetici,
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-16 bg-muted rounded-xl" />
        <div className="h-24 bg-muted rounded-xl" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-28 bg-muted rounded-xl" />
          ))}
        </div>
        <div className="h-72 bg-muted rounded-xl" />
        <div className="h-96 bg-muted rounded-xl" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-5">
        <div className="text-sm font-semibold text-destructive">Yönetici dashboardu yüklenemedi</div>
        <p className="text-xs text-muted-foreground mt-1">
          {error instanceof Error ? error.message : 'Bilinmeyen hata'}
        </p>
      </div>
    );
  }

  const { week, lastUpdated, aiBriefs, kpis, channels, triggerSplit, materialPrices, materialPriceWarning, heatmap, topProducts, satisfaction } = data;
  const lastUpdatedTime = new Date(lastUpdated).toLocaleTimeString('tr-TR');

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sabah <em className="not-italic text-primary">brifingi</em></h1>
          <p className="text-sm text-muted-foreground mt-1">
            Perakende üretici görünümü — kanal bazlı satış, mağaza stok haritası, hammadde maliyet trendi, müşteri memnuniyeti.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">{week}</div>
          <div>Son güncelleme · {lastUpdatedTime}</div>
          <div>Sahip · GM + Üretim Müdürü</div>
        </div>
      </header>

      {/* AI Brief */}
      {aiBriefs.length > 0 && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            AI Brifingi · Sabah 08:00
          </div>
          <div className="text-sm leading-relaxed text-foreground/90 space-y-2">
            {aiBriefs.map((b, i) => (
              <p key={i}>
                <strong>{b.title}</strong> — {b.body}
                {b.action && <span className="text-primary"> · {b.action}</span>}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.label}
            </div>
            <div className="text-3xl font-bold leading-none">{k.value}</div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-muted-foreground">{k.sub}</span>
              <span className={cn('inline-flex items-center gap-1 font-semibold', k.tone ? toneClass[k.tone] : '')}>
                {k.direction === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {k.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sales by channel + Hammadde */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Satış <em className="not-italic text-primary">kanalları</em> · Nisan</h3>
            <span className="text-xs text-muted-foreground">Ciro × adet</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {channels.map((c) => (
              <div key={c.name} className="rounded-lg border border-border p-4 bg-background/50">
                <div className="text-xs text-muted-foreground mb-1">{c.name}</div>
                <div className="text-2xl font-bold leading-none">{formatRevenue(Number(c.revenue))}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {c.quantity} adet · ort. ₺{Math.round(Number(c.avgPrice)).toLocaleString('tr-TR')}
                </div>
                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="text-muted-foreground">{c.sharePercent}</span>
                  <span className="text-success font-semibold">↑ {c.delta}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              Üretim Tetikleme Dağılımı · Nisan
            </div>
            <div className="flex h-9 overflow-hidden rounded-md text-xs font-medium text-white">
              {triggerSplit.map((t) => (
                <div
                  key={t.channel}
                  style={{ width: `${t.percent}%` }}
                  className={cn('grid place-items-center', triggerColorClass[t.color] ?? 'bg-muted')}
                >
                  {t.percent}% {t.channel}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-2 text-[10px] text-muted-foreground">
              {triggerSplit.map((t) => (
                <span key={t.channel} className="inline-flex items-center gap-1.5">
                  <span className={cn('w-2 h-2 rounded-sm', triggerColorClass[t.color] ?? 'bg-muted')} />
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-3">
            <h3 className="text-sm font-semibold">Hammadde <em className="not-italic text-primary">fiyat</em></h3>
            <span className="text-xs text-muted-foreground">Son 30 gün</span>
          </div>
          <table className="w-full text-xs">
            <tbody>
              {materialPrices.map((h) => {
                const kotu = Number(h.deltaPercent) > 0;
                return (
                  <tr key={h.name} className="border-b border-border last:border-0">
                    <td className="py-2">{h.name}</td>
                    <td className="py-2 text-right tabular-nums font-medium">
                      ₺{Math.round(Number(h.price)).toLocaleString('tr-TR')}
                    </td>
                    <td className={cn('py-2 text-right tabular-nums font-semibold', kotu ? 'text-destructive' : 'text-success')}>
                      {formatPriceDelta(Number(h.deltaPercent))}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {materialPriceWarning && (
            <div className="mt-4 rounded-md bg-destructive/10 border-l-[3px] border-destructive px-3 py-2 text-xs text-muted-foreground">
              <span className="text-destructive font-semibold">Marj uyarısı</span> — {materialPriceWarning}
            </div>
          )}
        </div>
      </div>

      {/* Heatmap */}
      <div className="bg-card border border-border rounded-xl p-5 overflow-x-auto">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Mağaza <em className="not-italic text-primary">stok haritası</em> · top SKU × mağaza</h3>
          <span className="text-xs text-muted-foreground">Hücre = haftalık satış / mevcut stok oranı</span>
        </div>
        <table className="w-full text-xs border-separate border-spacing-1">
          <thead>
            <tr>
              <th className="text-left font-mono uppercase tracking-wider text-[10px] text-muted-foreground"></th>
              {heatmap.stores.map((m) => (
                <th key={m} className="font-mono uppercase tracking-wider text-[10px] text-muted-foreground">{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {heatmap.rows.map((row) => (
              <tr key={row.sku}>
                <td className="text-left font-medium pr-3 whitespace-nowrap">{row.sku}</td>
                {row.coverDays.map((g, i) => (
                  <td key={i}>
                    <div className={cn('h-9 rounded grid place-items-center border tabular-nums', gunRengi(g))}>
                      {g >= 30 ? `${g}+` : `${g}g`}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-wrap gap-4 mt-4 text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-destructive/30 border border-destructive/40" /> Kritik (≤3 gün)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-warning/25 border border-warning/40" /> Düşük (4-7g)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-warning/15 border border-warning/20" /> İzlenmeli</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-muted/40 border border-border" /> Normal</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-success/10 border border-success/20" /> Bol</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-success/20 border border-success/40" /> Aşırı stok</span>
        </div>
      </div>

      {/* Top satan + Memnuniyet */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Top satan <em className="not-italic text-primary">modeller</em> · Nisan</h3>
            <span className="text-xs text-muted-foreground">Adet × tüm kanallar</span>
          </div>
          <div className="space-y-3">
            {topProducts.map((m, i) => (
              <div key={m.name} className="grid grid-cols-[24px_1fr_120px_50px] items-center gap-3">
                <div className="w-6 h-6 rounded grid place-items-center bg-primary/10 text-primary text-xs font-bold">{i + 1}</div>
                <div>
                  <div className="text-sm font-medium">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.variant}</div>
                </div>
                <div className="h-1.5 rounded-full bg-muted/40 overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${m.widthPercent}%` }} />
                </div>
                <div className="text-right text-sm font-semibold tabular-nums">{m.quantity}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Müşteri <em className="not-italic text-primary">memnuniyeti</em></h3>
            <span className="text-xs text-muted-foreground">Son 90 gün</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MemKart label="NPS" deger={String(satisfaction.nps)} alt="Anket sonucu" tone="success" />
            <MemKart label="Ortalama Puan" deger={Number(satisfaction.avgRating).toFixed(1)} alt="Google + Trendyol" suff="/5" />
            <MemKart label="İade Oranı" deger={Number(satisfaction.returnPercent).toFixed(1)} alt="Hedef ≤ %3" suff="%" tone="warning" />
            <MemKart label="Açık Şikayet" deger={String(satisfaction.openComplaints)} alt="Çözülmemiş" tone="destructive" />
          </div>
          {satisfaction.improvementNote && (
            <div className="mt-4 rounded-md bg-success/10 border-l-[3px] border-success px-3 py-2.5 text-xs text-muted-foreground">
              <div className="text-success font-semibold uppercase tracking-wider mb-0.5">İyileşme</div>
              {satisfaction.improvementNote}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MemKart({ label, deger, alt, suff, tone }: { label: string; deger: string; alt: string; suff?: string; tone?: 'success' | 'warning' | 'destructive' }) {
  const renk = tone ? toneClass[tone] : 'text-foreground';
  return (
    <div className="rounded-lg border border-border bg-background/50 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-1.5">{label}</div>
      <div className={cn('text-2xl font-bold leading-none', renk)}>
        {deger}
        {suff && <span className="text-base text-muted-foreground font-normal">{suff}</span>}
      </div>
      <div className="text-[11px] text-muted-foreground mt-1">{alt}</div>
    </div>
  );
}
