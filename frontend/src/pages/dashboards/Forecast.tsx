import { Sparkles, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'Forecast — Mayıs', deger: '3.4', unit: 'K adet', alt: '±%8 güven aralığı', delta: '+%6', tone: 'foreground', dir: 'up' },
  { etiket: 'Forecast — Haziran', deger: '4.1', unit: 'K adet', alt: 'Bayram öncesi pik', delta: '+%21', tone: 'foreground', dir: 'up' },
  { etiket: 'Doğruluk · 6 ay', deger: '88', unit: '%', alt: 'Hedef ≥ 85%', delta: '+2pt', tone: 'success', dir: 'up' },
  { etiket: 'Yanlış Alarm', deger: '11', unit: '%', alt: 'Hedef < 15%', delta: '−3pt', tone: 'warning', dir: 'up' },
  { etiket: 'Aksiyona Çevirilen', deger: '14', unit: '', alt: 'Üretim önceliği', delta: '→', tone: 'muted-foreground', dir: 'flat' },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  foreground: 'text-foreground',
  'muted-foreground': 'text-muted-foreground',
};

// y inverted from HTML: 5K=30, 4K=90, 3K=150, 2K=210 — invert to actual numeric values
// HTML actual points (y values mapped: y=180→2.5K, 170→2.67K etc). Convert by: value = 5 - (y-30)/60
function yToValue(y: number): number {
  return Math.round((5 - (y - 30) / 60) * 100) / 100;
}

const chartData = [
  { ay: 'Eyl', gercek: yToValue(180) },
  { ay: 'Eki', gercek: yToValue(170) },
  { ay: 'Kas', gercek: yToValue(150) },
  { ay: 'Ara', gercek: yToValue(140) },
  { ay: 'Oca', gercek: yToValue(130) },
  { ay: 'Şub', gercek: yToValue(150) },
  { ay: 'Mar', gercek: yToValue(170) },
  { ay: 'Nis', gercek: yToValue(160) },
  { ay: 'May', gercek: yToValue(155), forecast: yToValue(155), bandLow: yToValue(180), bandHigh: yToValue(135) },
  { ay: 'Haz', forecast: yToValue(145), bandLow: yToValue(170), bandHigh: yToValue(125) },
  { ay: 'Tem', forecast: yToValue(95), bandLow: yToValue(120), bandHigh: yToValue(75) },
  { ay: 'Ağu', forecast: yToValue(115), bandLow: yToValue(140), bandHigh: yToValue(90) },
  { ay: 'Eyl', forecast: yToValue(135), bandLow: yToValue(160), bandHigh: yToValue(110) },
  { ay: 'Eki', forecast: yToValue(150), bandLow: yToValue(180), bandHigh: yToValue(130) },
  { ay: 'Kas', forecast: yToValue(135), bandLow: yToValue(165), bandHigh: yToValue(115) },
  { ay: 'Ara', forecast: yToValue(120), bandLow: yToValue(150), bandHigh: yToValue(100) },
  { ay: 'Oca', forecast: yToValue(110), bandLow: yToValue(140), bandHigh: yToValue(90) },
];

// Compute area band (bandLow..bandHigh) — recharts Area needs a single value or array
const chartDataWithBand = chartData.map((d) => ({
  ...d,
  band: d.bandLow !== undefined && d.bandHigh !== undefined ? [d.bandHigh, d.bandLow] : undefined,
}));

const aylar = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

const seasonal: { ailesi: string; aylar: number[] }[] = [
  { ailesi: 'Yatak odası', aylar: [0.7, 0.8, 1.0, 1.1, 1.2, 1.5, 1.0, 0.9, 1.3, 1.2, 1.4, 1.0] },
  { ailesi: 'Oturma grubu', aylar: [0.8, 0.9, 1.0, 1.1, 1.0, 1.3, 0.7, 0.6, 1.2, 1.1, 1.4, 1.0] },
  { ailesi: 'Yemek odası', aylar: [0.9, 1.0, 1.0, 1.0, 1.0, 1.2, 0.8, 0.7, 1.1, 1.0, 1.2, 0.9] },
  { ailesi: 'Çocuk odası', aylar: [0.6, 0.7, 0.9, 1.0, 1.0, 1.0, 1.3, 1.6, 1.5, 0.8, 0.7, 0.6] },
  { ailesi: 'Ofis', aylar: [1.2, 1.0, 0.8, 0.7, 0.7, 0.6, 0.6, 0.7, 1.5, 1.3, 0.9, 0.7] },
  { ailesi: 'Bahçe / dış', aylar: [0.3, 0.4, 0.9, 1.3, 1.7, 1.5, 1.2, 0.9, 0.6, 0.4, 0.3, 0.2] },
];

function seasonalCellClass(v: number): string {
  if (v >= 1.4) return 'bg-destructive/40 text-destructive border-destructive/40';
  if (v >= 1.2) return 'bg-warning/50 text-warning-foreground border-warning/40';
  if (v >= 0.9) return 'bg-warning/20 text-warning border-warning/20';
  return 'bg-muted/40 text-muted-foreground border-border';
}

const oneriler = [
  {
    baslik: 'Aurora kanepe gri · ek 80 adet üret',
    guven: 92,
    govde: (
      <>
        Mevcut stok 24 adet · Mayıs sonu beklentisi <strong className="text-foreground font-mono">104 adet</strong> · Kurban Bayramı pikinden önce yetiştirilmek isteniyorsa <strong className="text-foreground font-mono">15 Mayıs</strong>'a kadar üretim emri açılmalı. Sünger maliyeti +%14 oldu, marj baskısı var ama stoksuz kalmak %18 ciro kaybı demek.
      </>
    ),
    butonlar: ['Üretim emri aç', 'Detay', 'Reddet'],
  },
  {
    baslik: 'Çocuk odası kategorisi · stok büyüt',
    guven: 86,
    govde: (
      <>
        Ağustos-Eylül okul dönemi pikinde tarihsel olarak <strong className="text-foreground font-mono">+%55 talep</strong>. Tedarik sürelerinin uzunluğu nedeniyle <strong className="text-foreground font-mono">Haziran ortasından</strong> başlayarak stok büyütülmeli. Ranza, çalışma masası, gardırop 2K odak.
      </>
    ),
    butonlar: ['Plana ekle', 'Detay', 'Reddet'],
  },
  {
    baslik: 'Tokyo yan sehpa · üretimi yavaşlat',
    guven: 78,
    govde: (
      <>
        Stok rotation 8 mağazada <strong className="text-foreground font-mono">30+ gün</strong>. Forecast 6 ay boyunca düşüş eğilimi. Mevcut stok mevcut hızda <strong className="text-foreground font-mono">11 hafta</strong>lık satışı karşılıyor. Kampanya veya outlet'e yönlendirme önerilir; üretim 6 hafta durdurulabilir.
      </>
    ),
    butonlar: ['Üretim durdur', 'Kampanya öner', 'Reddet'],
  },
  {
    baslik: 'Bahçe kategorisi · zirve haftası geçildi',
    guven: 89,
    govde: (
      <>
        Mayıs'ta zirve, Eylül'den itibaren keskin düşüş. <strong className="text-foreground font-mono">15 Ağustos</strong>'a kadar son üretim partisi planlanmalı; sonrası iade-stok riski yüksek. Geçen yıl Eylül'de <strong className="text-foreground font-mono">320 adet</strong> stoksuzluk + Aralık'ta <strong className="text-foreground font-mono">450 adet</strong> aşırı stok yaşandı.
      </>
    ),
    butonlar: ['Üretim takvimini ayarla', 'Reddet'],
  },
];

export default function Forecast() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Talep <em className="not-italic text-primary">tahmini</em> & öneri
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            12 ay forward forecast — kanal × ürün ailesi × mevsim. AI mevsimsel paterni öğreniyor; kampanya, tatil ve makro trendleri katıyor.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">Model · Prophet+ARIMA</div>
          <div>Doğruluk %88 · son 6 ay</div>
          <div>Eğitim · 24 ay veri</div>
        </div>
      </header>

      {/* AI Brief */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          AI Forecast Önerileri
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <strong>Kurban Bayramı öncesi (15-22 Haziran)</strong> son 3 yılın patternine göre yatak odası kategorisi +%34, oturma grubu +%18 sıçrıyor. <strong>Üretim 4 hafta önce başlamalı</strong> — bugün karar alınmazsa Aurora kanepe ve Soho yatak başlığında stoksuzluk %72 olasılık. Sünger fiyatı yükseldiği için stratejik stok kararı kritik.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className="text-3xl font-bold leading-none">
              {k.deger}
              {k.unit && <span className="text-sm text-muted-foreground font-normal ml-1">{k.unit}</span>}
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-muted-foreground">{k.alt}</span>
              <span className={cn('inline-flex items-center gap-1 font-semibold', toneClass[k.tone])}>
                {k.dir === 'up' ? (
                  <TrendingUp className="w-3 h-3" />
                ) : k.dir === 'down' ? (
                  <TrendingDown className="w-3 h-3" />
                ) : (
                  <ArrowRight className="w-3 h-3" />
                )}
                {k.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Forecast Chart */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            12 ay <em className="not-italic text-primary">forward</em> tahmin · gerçek vs forecast
          </h3>
          <span className="text-xs text-muted-foreground">Aylık adet · tüm kanallar</span>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartDataWithBand} margin={{ top: 12, right: 24, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" vertical={false} />
              <XAxis
                dataKey="ay"
                stroke="hsl(var(--muted-foreground))"
                fontSize={10}
                tickLine={false}
                axisLine={{ stroke: 'hsl(var(--border))' }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                domain={[2, 5]}
                tickFormatter={(v) => `${v}K`}
              />
              <Tooltip
                contentStyle={{
                  background: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="band"
                stroke="none"
                fill="hsl(var(--primary))"
                fillOpacity={0.12}
                connectNulls
              />
              <Line
                type="monotone"
                dataKey="gercek"
                stroke="hsl(var(--warning))"
                strokeWidth={2.5}
                dot={{ r: 3, fill: 'hsl(var(--card))', strokeWidth: 2 }}
                connectNulls
                name="Gerçek"
              />
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                strokeDasharray="6 4"
                dot={{ r: 3, fill: 'hsl(var(--card))', strokeWidth: 2 }}
                connectNulls
                name="Forecast"
              />
              <ReferenceLine
                x="May"
                stroke="hsl(var(--warning))"
                strokeDasharray="2 4"
                label={{ value: 'BUGÜN', position: 'top', fill: 'hsl(var(--warning))', fontSize: 9 }}
              />
              <ReferenceLine x="Tem" stroke="hsl(var(--destructive))" strokeDasharray="2 2" opacity={0.5} />
              <ReferenceLine x="Eki" stroke="hsl(var(--destructive))" strokeDasharray="2 2" opacity={0.5} />
              <ReferenceLine x="Ara" stroke="hsl(var(--destructive))" strokeDasharray="2 2" opacity={0.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap gap-6 mt-3 text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-0.5 bg-warning" />
            Gerçek
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 border-t border-dashed border-primary" />
            Forecast
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-2 bg-primary/20" />
            %80 güven aralığı
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 border-t border-dashed border-destructive" />
            Önemli olay
          </span>
        </div>
      </div>

      {/* Seasonal heatmap */}
      <div className="bg-card border border-border rounded-xl p-5 overflow-x-auto">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Ürün ailesi <em className="not-italic text-primary">×</em> ay · mevsimsel ısı haritası
          </h3>
          <span className="text-xs text-muted-foreground">Son 24 ay öğrenilmiş pattern</span>
        </div>
        <table className="w-full text-xs border-separate border-spacing-1">
          <thead>
            <tr>
              <th></th>
              {aylar.map((ay) => (
                <th
                  key={ay}
                  className="font-mono uppercase tracking-wider text-[10px] text-muted-foreground"
                >
                  {ay}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {seasonal.map((row) => (
              <tr key={row.ailesi}>
                <td className="text-left font-medium pr-3 whitespace-nowrap">{row.ailesi}</td>
                {row.aylar.map((v, i) => (
                  <td key={i}>
                    <div
                      className={cn(
                        'h-9 rounded grid place-items-center border tabular-nums font-mono',
                        seasonalCellClass(v)
                      )}
                    >
                      {v.toFixed(1)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
          Değer = bu ayın o kategoride ortalama satışa oranı (1.0 = ortalama)
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            AI <em className="not-italic text-primary">üretim</em> önerileri · forecast tabanlı
          </h3>
          <span className="text-xs text-muted-foreground">14 öneri · 5 yüksek öncelikli</span>
        </div>
        <div className="space-y-3">
          {oneriler.map((o) => (
            <div
              key={o.baslik}
              className="rounded-lg border border-border border-l-[3px] border-l-primary bg-background/50 p-4"
            >
              <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
                <div className="text-sm font-semibold">{o.baslik}</div>
                <div className="text-[10px] uppercase tracking-wider text-primary font-mono">
                  GÜVEN %{o.guven}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{o.govde}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {o.butonlar.map((b, i) => (
                  <button
                    key={b}
                    className={cn(
                      'text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-md border transition-colors',
                      i === 0
                        ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                        : 'bg-card text-foreground border-border hover:bg-muted'
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
