import { Sparkles, TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'Açık PO', deger: '32', alt: 'Toplam ₺428K', delta: '→', tone: 'muted', dir: 'flat' },
  { etiket: 'Geciken Teslimat', deger: '3', alt: 'Üretim riski', delta: '+1', tone: 'destructive', dir: 'down' },
  { etiket: 'Onay Bekleyen', deger: '5', alt: '₺206K · MRP\'den', delta: '→', tone: 'warning', dir: 'flat' },
  { etiket: 'Zamanında Teslim', deger: '87%', alt: 'Hedef ≥ 90%', delta: '−2pt', tone: 'warning', dir: 'down' },
  { etiket: 'Aktif Tedarikçi', deger: '28', alt: '4 stratejik', delta: '→', tone: 'muted', dir: 'flat' },
];

const funnel = [
  { ad: 'Talep', count: '12', tutar: '₺184K', state: 'normal' },
  { ad: 'Onayda', count: '5', tutar: '₺206K', state: 'active' },
  { ad: 'Gönderildi', count: '8', tutar: '₺142K', state: 'normal' },
  { ad: 'Yolda · Geciken', count: '7', extra: '(3)', tutar: '₺94K · 3 geç', state: 'late' },
  { ad: 'Teslim · Bu hafta', count: '12', tutar: '₺238K', state: 'normal' },
];

const geciken = [
  {
    po: 'PO-2026-0412',
    malzeme: 'Sünger 35 dansite · 80 blok',
    tedarikci: 'Sünger A.Ş.',
    tutar: '₺11.4K',
    plan: '28 Nisan',
    gecikme: '5 gün',
    gecikmeTone: 'destructive' as const,
    etki: 'Aurora durur',
    etkiTone: 'destructive' as const,
    aksiyon: 'Acil ara',
    aksiyonTone: 'destructive' as const,
  },
  {
    po: 'PO-2026-0418',
    malzeme: 'MDF Lake gri 18mm · 150 m²',
    tedarikci: 'Kastamonu Ent.',
    tutar: '₺61.8K',
    plan: '1 Mayıs',
    gecikme: '2 gün',
    gecikmeTone: 'destructive' as const,
    etki: 'Showroom risk',
    etkiTone: 'warning' as const,
    aksiyon: 'Eskalasyon',
    aksiyonTone: 'destructive' as const,
  },
  {
    po: 'PO-2026-0421',
    malzeme: 'Edge bant 1mm beyaz · 800m',
    tedarikci: 'Düzce Edge',
    tutar: '₺14.4K',
    plan: '2 Mayıs',
    gecikme: '1 gün',
    gecikmeTone: 'warning' as const,
    etki: 'Saat hattı dur.',
    etkiTone: 'warning' as const,
    aksiyon: 'Hızlı kargo',
    aksiyonTone: 'muted' as const,
  },
];

const tedarikciler = [
  {
    ad: 'Kastamonu Entegre',
    meta: 'MDF, Sunta · 4 yıl iş ortağı',
    zamaninda: '92%',
    zamanindaTone: 'success' as const,
    kalite: '%99',
    kaliteTone: 'success' as const,
    po: '14',
    skor: 'A',
    skorTone: 'success' as const,
  },
  {
    ad: 'Bursa Tekstil',
    meta: 'Şönil, kadife · 6 yıl iş ortağı',
    zamaninda: '95%',
    zamanindaTone: 'success' as const,
    kalite: '%98',
    kaliteTone: 'success' as const,
    po: '22',
    skor: 'A',
    skorTone: 'success' as const,
  },
  {
    ad: 'Yay-Tek',
    meta: 'Yatak yayı · 3 yıl iş ortağı',
    zamaninda: '84%',
    zamanindaTone: 'warning' as const,
    kalite: '%96',
    kaliteTone: 'success' as const,
    po: '9',
    skor: 'B',
    skorTone: 'warning' as const,
  },
  {
    ad: 'Sünger A.Ş.',
    meta: 'Sünger blokları · 5 yıl iş ortağı',
    zamaninda: '72%',
    zamanindaTone: 'destructive' as const,
    kalite: '%93',
    kaliteTone: 'warning' as const,
    po: '18',
    skor: 'C',
    skorTone: 'destructive' as const,
  },
  {
    ad: 'Düzce Edge',
    meta: 'Edge bant · 2 yıl iş ortağı',
    zamaninda: '86%',
    zamanindaTone: 'warning' as const,
    kalite: '%97',
    kaliteTone: 'success' as const,
    po: '11',
    skor: 'B',
    skorTone: 'warning' as const,
  },
];

type FiyatTrend = {
  ad: string;
  fiyat: string;
  delta: string;
  tone: 'destructive' | 'warning' | 'success' | 'muted';
  dir: 'up' | 'down' | 'flat';
  spark: { v: number }[];
};

const fiyatTrend: FiyatTrend[] = [
  { ad: 'Sünger 35 (kg)', fiyat: '₺142', delta: '+%14', tone: 'destructive', dir: 'down', spark: [24, 22, 20, 16, 14, 10, 8, 4].map((v) => ({ v })) },
  { ad: 'Sunta 18mm (m²)', fiyat: '₺238', delta: '+%8', tone: 'warning', dir: 'down', spark: [22, 20, 18, 16, 15, 13, 11, 10].map((v) => ({ v })) },
  { ad: 'MDF Lake (m²)', fiyat: '₺412', delta: '+%6', tone: 'warning', dir: 'down', spark: [20, 19, 18, 16, 14, 13, 11, 10].map((v) => ({ v })) },
  { ad: 'Yatak yayı (set)', fiyat: '₺520', delta: '+%4', tone: 'warning', dir: 'down', spark: [18, 18, 17, 16, 15, 14, 13, 12].map((v) => ({ v })) },
  { ad: 'Şönil kumaş (m)', fiyat: '₺186', delta: '−%2', tone: 'success', dir: 'up', spark: [14, 15, 16, 16, 17, 17, 18, 18].map((v) => ({ v })) },
  { ad: 'Edge bant 1mm (m)', fiyat: '₺18', delta: '→ %0', tone: 'muted', dir: 'flat', spark: [16, 16, 16, 16, 16, 16, 16, 16].map((v) => ({ v })) },
  { ad: 'Metal ayak (set)', fiyat: '₺85', delta: '+%0.5', tone: 'muted', dir: 'flat', spark: [15, 15, 16, 16, 15, 15, 16, 16].map((v) => ({ v })) },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  muted: 'text-muted-foreground',
};

const skorBadge: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
};

const pillTone: Record<string, string> = {
  success: 'bg-success/15 text-success border-success/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  destructive: 'bg-destructive/15 text-destructive border-destructive/30',
  muted: 'bg-muted/40 text-muted-foreground border-border',
};

const sparkColor: Record<string, string> = {
  success: 'hsl(var(--success))',
  warning: 'hsl(var(--warning))',
  destructive: 'hsl(var(--destructive))',
  muted: 'hsl(var(--muted-foreground))',
};

function TrendIcon({ dir }: { dir: 'up' | 'down' | 'flat' }) {
  if (dir === 'up') return <TrendingUp className="w-3 h-3" />;
  if (dir === 'down') return <TrendingDown className="w-3 h-3" />;
  return <Minus className="w-3 h-3" />;
}

export default function Satinalma() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Satınalma <em className="not-italic text-primary">komutası</em>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Açık siparişler, geciken teslimatlar, tedarikçi performansı, hammadde fiyat trendi ve onaya bekleyen MRP önerileri.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">SATINALMA · Açık 32 PO</div>
          <div>Sahip · Selma G. (Sat.alma)</div>
          <div>Bu hafta · 18 yeni PO</div>
        </div>
      </header>

      {/* KPI */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className="text-3xl font-bold leading-none">{k.deger}</div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-muted-foreground">{k.alt}</span>
              <span className={cn('inline-flex items-center gap-1 font-semibold', toneClass[k.tone])}>
                <TrendIcon dir={k.dir as 'up' | 'down' | 'flat'} />
                {k.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Brief */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary font-mono mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Satınalma Önerisi
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <strong>Sünger A.Ş. son 3 PO'sunu geciktirdi</strong> (ort. 2.4 gün); alternatif tedarikçi{' '}
          <strong>Modus Sünger</strong> aynı kalitede %4 daha pahalı ama 1 gün daha hızlı.{' '}
          <strong>MDF Lake</strong> fiyatları 4 hafta üst üste arttı; <strong>3 aylık forward kontrat</strong>{' '}
          ile bugünkü fiyat sabitlenebilir — tahmini tasarruf <strong className="text-foreground">₺48K</strong>.
        </p>
      </div>

      {/* PO Funnel */}
      <div className="bg-card border border-border rounded-xl p-2">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-border rounded-lg overflow-hidden">
          {funnel.map((f, i) => (
            <div
              key={f.ad}
              className={cn(
                'relative bg-card p-5 transition-colors hover:bg-muted/30',
                f.state === 'active' && 'bg-warning/5',
                f.state === 'late' && 'bg-destructive/5'
              )}
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
                {f.ad}
              </div>
              <div
                className={cn(
                  'text-3xl font-bold leading-none',
                  f.state === 'active' && 'text-warning',
                  f.state === 'late' && 'text-destructive'
                )}
              >
                {f.count}
                {f.extra && <span className="text-base text-destructive ml-1">{f.extra}</span>}
              </div>
              <div className="text-[11px] font-mono text-muted-foreground mt-2">{f.tutar}</div>
              {i < funnel.length - 1 && (
                <span className="hidden lg:block absolute right-[-10px] top-1/2 -translate-y-1/2 text-muted-foreground text-base z-10">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Late deliveries */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Geciken <em className="not-italic text-primary">teslimatlar</em>
          </h3>
          <span className="text-xs text-muted-foreground">Üretim risk altında</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground font-mono uppercase tracking-wider text-[10px]">
              <th className="py-2 pr-3">PO No</th>
              <th className="py-2 pr-3">Malzeme</th>
              <th className="py-2 pr-3">Tedarikçi</th>
              <th className="py-2 pr-3 text-right">Tutar</th>
              <th className="py-2 pr-3 text-right">Plan teslim</th>
              <th className="py-2 pr-3 text-right">Gecikme</th>
              <th className="py-2 pr-3">Etki</th>
              <th className="py-2">Aksiyon</th>
            </tr>
          </thead>
          <tbody>
            {geciken.map((g) => (
              <tr key={g.po} className="border-b border-border last:border-0">
                <td className="py-3 pr-3 font-semibold">{g.po}</td>
                <td className="py-3 pr-3">{g.malzeme}</td>
                <td className="py-3 pr-3 text-muted-foreground">{g.tedarikci}</td>
                <td className="py-3 pr-3 text-right tabular-nums">{g.tutar}</td>
                <td className="py-3 pr-3 text-right tabular-nums text-muted-foreground">{g.plan}</td>
                <td className={cn('py-3 pr-3 text-right tabular-nums font-semibold', toneClass[g.gecikmeTone])}>
                  {g.gecikme}
                </td>
                <td className="py-3 pr-3">
                  <span
                    className={cn(
                      'inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider',
                      pillTone[g.etkiTone]
                    )}
                  >
                    {g.etki}
                  </span>
                </td>
                <td className="py-3">
                  <button
                    className={cn(
                      'inline-flex items-center px-2.5 py-1 rounded border text-[10px] font-mono uppercase tracking-wider transition-colors hover:opacity-80',
                      pillTone[g.aksiyonTone]
                    )}
                  >
                    {g.aksiyon}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Suppliers + Price trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Tedarikçi <em className="not-italic text-primary">karnesi</em>
            </h3>
            <span className="text-xs text-muted-foreground">Son 90 gün</span>
          </div>
          <div className="space-y-2.5">
            {tedarikciler.map((t) => (
              <div
                key={t.ad}
                className="rounded-lg border border-border bg-background/50 p-4 grid grid-cols-[1fr_auto] gap-4 items-center"
              >
                <div>
                  <div className="text-sm font-medium">{t.ad}</div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mt-0.5">
                    {t.meta}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2 text-[11px] font-mono">
                    <span>
                      Zamanında <strong className={toneClass[t.zamanindaTone]}>{t.zamaninda}</strong>
                    </span>
                    <span>
                      Kalite <strong className={toneClass[t.kaliteTone]}>{t.kalite}</strong>
                    </span>
                    <span className="text-muted-foreground">
                      PO · <strong className="text-foreground">{t.po}</strong>
                    </span>
                  </div>
                </div>
                <div className={cn('text-4xl font-bold leading-none', skorBadge[t.skorTone])}>{t.skor}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Fiyat <em className="not-italic text-primary">trendi</em> · 6 ay
            </h3>
            <span className="text-xs text-muted-foreground">Hammadde · TL</span>
          </div>
          <div className="space-y-1">
            {fiyatTrend.map((f) => (
              <div
                key={f.ad}
                className="grid grid-cols-[1fr_70px_100px_60px] gap-3 items-center py-2.5 border-b border-border last:border-0"
              >
                <div className="text-sm font-medium">{f.ad}</div>
                <div className="text-xs font-mono text-right tabular-nums">{f.fiyat}</div>
                <div className="h-8 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={f.spark}>
                      <Line
                        type="monotone"
                        dataKey="v"
                        stroke={sparkColor[f.tone]}
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div
                  className={cn(
                    'text-xs font-semibold inline-flex items-center justify-end gap-1',
                    toneClass[f.tone]
                  )}
                >
                  <TrendIcon dir={f.dir} />
                  {f.delta}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-md bg-success/10 border-l-[3px] border-success px-3 py-2.5 text-xs text-muted-foreground">
            <div className="text-success font-semibold uppercase tracking-wider mb-0.5 inline-flex items-center gap-1.5">
              <AlertCircle className="w-3 h-3" /> Forward kontrat fırsatı
            </div>
            MDF Lake için 3 ay bugünkü fiyatla bağlanırsa{' '}
            <strong className="text-foreground">₺48K tasarruf</strong> öngörülüyor.
          </div>
        </div>
      </div>
    </div>
  );
}
