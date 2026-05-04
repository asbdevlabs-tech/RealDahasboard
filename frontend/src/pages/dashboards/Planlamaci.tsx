import { Sparkles, TrendingUp, TrendingDown, AlertTriangle, AlertOctagon, Info, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'Bugün Aktif İş Emri', deger: '47', alt: '23 başladı · 24 sırada', delta: '%49', tone: 'muted-foreground', dir: 'flat' },
  { etiket: 'Mağaza Tetikleme Havuzu', deger: '14', alt: 'Stok < 7 gün', delta: '+3', tone: 'warning', dir: 'down' },
  { etiket: 'Bugün Plan Bütünlüğü', deger: '92%', alt: '8% kayma var', delta: '−1.5pt', tone: 'success', dir: 'down' },
  { etiket: 'Çözülmemiş Çakışma', deger: '2', alt: 'Aksiyon gerekli!', delta: '+1', tone: 'destructive', dir: 'down' },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  'muted-foreground': 'text-muted-foreground',
};

type Bar = { left: number; width: number; tone: 'ok' | 'warn' | 'bad' | 'done'; label: string };

const ganttRows: { merkez: string; kod: string; bars: Bar[] }[] = [
  {
    merkez: 'Ebatlama',
    kod: 'EBAT-1',
    bars: [
      { left: 0, width: 18, tone: 'done', label: 'Aurora · bitti' },
      { left: 18, width: 22, tone: 'ok', label: 'Lina yemek · 70/80' },
      { left: 42, width: 18, tone: 'ok', label: 'Soho başlık' },
      { left: 62, width: 14, tone: 'ok', label: 'Vega berjer' },
      { left: 78, width: 18, tone: 'warn', label: 'Berlin TV' },
    ],
  },
  {
    merkez: 'CNC-A',
    kod: 'CNC-İST-A',
    bars: [
      { left: 0, width: 8, tone: 'done', label: 'setup' },
      { left: 8, width: 32, tone: 'bad', label: 'Showroom MTO · 45/80 ⚠' },
      { left: 42, width: 24, tone: 'warn', label: 'Milano gardırop' },
      { left: 68, width: 18, tone: 'ok', label: 'Roma masa' },
      { left: 88, width: 12, tone: 'ok', label: 'Tokyo sehpa' },
    ],
  },
  {
    merkez: 'CNC-B',
    kod: 'CNC-İST-B',
    bars: [
      { left: 0, width: 14, tone: 'warn', label: 'setup-12dk' },
      { left: 16, width: 24, tone: 'ok', label: 'Aurora yan' },
      { left: 42, width: 22, tone: 'ok', label: 'Lina ayak' },
      { left: 66, width: 20, tone: 'ok', label: 'Vega bağ' },
    ],
  },
  {
    merkez: 'Edge Bander',
    kod: 'EB-1',
    bars: [
      { left: 0, width: 14, tone: 'done', label: 'Milano · bitti' },
      { left: 14, width: 28, tone: 'warn', label: 'Showroom · 18/80' },
      { left: 44, width: 18, tone: 'ok', label: 'Soho başlık' },
      { left: 64, width: 22, tone: 'ok', label: 'Lina ayak' },
      { left: 88, width: 12, tone: 'ok', label: 'Tokyo' },
    ],
  },
  {
    merkez: 'Boya Kabin',
    kod: 'BK-1',
    bars: [
      { left: 0, width: 36, tone: 'bad', label: 'Vega · kuruma 165dk' },
      { left: 38, width: 20, tone: 'ok', label: 'Milano' },
      { left: 60, width: 22, tone: 'ok', label: 'Showroom' },
      { left: 84, width: 16, tone: 'warn', label: 'Soho' },
    ],
  },
  {
    merkez: 'Lake Hattı',
    kod: 'LH-1',
    bars: [
      { left: 0, width: 22, tone: 'ok', label: 'Milano · 1.kat' },
      { left: 24, width: 28, tone: 'ok', label: 'Milano · 2.kat' },
      { left: 54, width: 24, tone: 'ok', label: 'Showroom' },
      { left: 80, width: 20, tone: 'ok', label: 'Aurora-B' },
    ],
  },
  {
    merkez: 'Döşeme',
    kod: 'DSM-1',
    bars: [
      { left: 4, width: 26, tone: 'ok', label: 'Aurora kanepe' },
      { left: 32, width: 22, tone: 'ok', label: 'Vega berjer' },
      { left: 56, width: 24, tone: 'ok', label: 'Soho başlık' },
      { left: 82, width: 18, tone: 'warn', label: 'Showroom' },
    ],
  },
  {
    merkez: 'Montaj-1',
    kod: 'MTJ-1',
    bars: [
      { left: 0, width: 12, tone: 'bad', label: 'parça bekliyor' },
      { left: 14, width: 26, tone: 'ok', label: 'Aurora' },
      { left: 42, width: 22, tone: 'ok', label: 'Milano' },
      { left: 66, width: 20, tone: 'ok', label: 'Lina' },
      { left: 88, width: 12, tone: 'warn', label: 'Vega' },
    ],
  },
];

const barTone: Record<Bar['tone'], string> = {
  ok: 'bg-success/80 text-success-foreground',
  warn: 'bg-warning/80 text-warning-foreground',
  bad: 'bg-destructive/85 text-destructive-foreground',
  done: 'bg-muted/60 text-muted-foreground border border-border',
};

const saatler = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18'];

const uyarilar: { sev: 'bad' | 'warn' | 'info'; baslik: string; aciklama: string; aksiyon: string }[] = [
  {
    sev: 'bad',
    baslik: "Showroom MTO ve Milano aynı saatte CNC-A'da",
    aciklama: 'Birinin kayması zorunlu · 45 dk çakışma',
    aksiyon: "CNC-B'ye al",
  },
  {
    sev: 'bad',
    baslik: 'Lake kabin tıkalı, Vega bekliyor',
    aciklama: '120 dk gecikme öngörüsü',
    aksiyon: 'Overtime',
  },
  {
    sev: 'warn',
    baslik: "Bahçeşehir mağaza · Aurora 3'lü gri kritik",
    aciklama: 'Stok 6 adet · haftalık 12 hareket · sevk 2 gün',
    aksiyon: 'Önceliğe al',
  },
  {
    sev: 'warn',
    baslik: 'Operatör Mehmet vardiyası dolu',
    aciklama: 'Yarın overtime ihtiyacı doğacak',
    aksiyon: 'Cuma izni',
  },
  {
    sev: 'info',
    baslik: 'W22 kapasitesi · %62 dolu',
    aciklama: 'Yeni kampanya stoku için yer var',
    aksiyon: 'Pazarlamaya bildir',
  },
];

const tetikleme: {
  sku: string;
  magaza: string;
  stok: number;
  haftalik: number;
  bitis: string;
  bitisTone: 'destructive' | 'warning';
  havuz: 'KRİTİK' | 'ACİL';
  aksiyon: string;
  primary: boolean;
}[] = [
  { sku: "Aurora 3'lü gri", magaza: 'İST · Bahçeşehir', stok: 6, haftalik: 12, bitis: '2 gün', bitisTone: 'destructive', havuz: 'KRİTİK', aksiyon: 'Önceliğe al', primary: true },
  { sku: 'Lina masa 160', magaza: 'İST · Maltepe', stok: 2, haftalik: 8, bitis: '1 gün', bitisTone: 'destructive', havuz: 'KRİTİK', aksiyon: 'Önceliğe al', primary: true },
  { sku: 'Vega berjer krem', magaza: 'ANK · Çankaya', stok: 5, haftalik: 9, bitis: '4 gün', bitisTone: 'destructive', havuz: 'ACİL', aksiyon: 'Bu hafta', primary: false },
  { sku: 'Soho başlık bej', magaza: 'İST · Kadıköy', stok: 8, haftalik: 11, bitis: '5 gün', bitisTone: 'warning', havuz: 'ACİL', aksiyon: 'Bu hafta', primary: false },
  { sku: 'Milano gardırop ceviz', magaza: 'İZM · Bornova', stok: 7, haftalik: 10, bitis: '5 gün', bitisTone: 'warning', havuz: 'ACİL', aksiyon: 'Bu hafta', primary: false },
];

const havuzPill: Record<'KRİTİK' | 'ACİL', string> = {
  KRİTİK: 'bg-destructive/20 text-destructive border-destructive/40',
  ACİL: 'bg-warning/20 text-warning border-warning/40',
};

const alertIcon: Record<'bad' | 'warn' | 'info', { icon: typeof AlertOctagon; tone: string }> = {
  bad: { icon: AlertOctagon, tone: 'text-destructive' },
  warn: { icon: AlertTriangle, tone: 'text-warning' },
  info: { icon: Info, tone: 'text-primary' },
};

export default function Planlamaci() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Çizelge <em className="not-italic text-primary">komutası</em>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sürükle-bırak Gantt + çakışma uyarıları + what-if simülasyonu. Mağaza tetikleme havuzlu, MTS ağırlıklı, showroom MTO entegre.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">VARDIYA 1 · 08:00–17:00</div>
          <div>Çalışan plan · v.2026.05.03-04</div>
          <div>Otomatik kayıt · 30 sn</div>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className="text-3xl font-bold leading-none">{k.deger}</div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className={k.tone === 'destructive' ? 'text-destructive' : 'text-muted-foreground'}>
                {k.alt}
              </span>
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

      {/* Gantt */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-baseline justify-between">
          <h3 className="text-sm font-semibold">
            Gantt <em className="not-italic text-primary">çizelgesi</em> · iş merkezleri × saat
          </h3>
          <span className="text-xs text-muted-foreground">3 Mayıs · 08:00 — 18:00</span>
        </div>

        {/* Header row */}
        <div className="grid grid-cols-[140px_repeat(11,1fr)] border-b border-border bg-background/50">
          <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground font-mono border-r border-border">
            İş merkezi
          </div>
          {saatler.map((s, i) => (
            <div
              key={s + i}
              className={cn(
                'px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground font-mono',
                i < saatler.length - 1 && 'border-r border-border'
              )}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Rows */}
        {ganttRows.map((row) => (
          <div
            key={row.merkez}
            className="grid grid-cols-[140px_1fr] border-b border-border last:border-0 min-h-[44px]"
          >
            <div className="px-3 py-2 bg-background/40 border-r border-border flex flex-col justify-center">
              <div className="text-xs font-medium">{row.merkez}</div>
              <div className="text-[9px] uppercase tracking-wider text-muted-foreground font-mono">
                {row.kod}
              </div>
            </div>
            <div
              className="relative"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, transparent 0, transparent calc(100%/11 - 1px), hsl(var(--border)) calc(100%/11 - 1px), hsl(var(--border)) calc(100%/11))',
              }}
            >
              {row.bars.map((b, i) => (
                <div
                  key={i}
                  className={cn(
                    'absolute top-2 h-7 rounded px-2 font-mono text-[10px] font-semibold flex items-center overflow-hidden whitespace-nowrap cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md',
                    barTone[b.tone]
                  )}
                  style={{ left: `${b.left}%`, width: `${b.width}%` }}
                  title={b.label}
                >
                  {b.label}
                </div>
              ))}
              {/* Now line at 7.5% */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-destructive shadow-[0_0_8px_hsl(var(--destructive))] z-10"
                style={{ left: '7.5%' }}
              >
                <span className="absolute -top-0 -left-6 bg-destructive text-destructive-foreground font-mono text-[9px] px-1 py-0.5 rounded">
                  08:42
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts + What-if */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Çakışma <em className="not-italic text-primary">&</em> uyarı listesi
            </h3>
            <span className="text-xs text-muted-foreground">Otomatik tespit</span>
          </div>
          <div className="space-y-2">
            {uyarilar.map((u, i) => {
              const { icon: Ico, tone } = alertIcon[u.sev];
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background/50"
                >
                  <Ico className={cn('w-5 h-5 flex-shrink-0', tone)} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{u.baslik}</div>
                    <div className="text-xs text-muted-foreground">{u.aciklama}</div>
                  </div>
                  <button className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 rounded border border-border text-warning hover:bg-warning hover:text-warning-foreground hover:border-warning transition-colors flex-shrink-0">
                    {u.aksiyon}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              "What-if" <em className="not-italic text-primary">simülasyon</em>
            </h3>
            <span className="text-xs text-muted-foreground">Showroom MTO yarına?</span>
          </div>
          <div className="grid grid-cols-[1fr_24px_1fr] gap-3">
            <div className="rounded-lg border border-border bg-background/50 p-4 opacity-70">
              <h4 className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
                Mevcut durum
              </h4>
              <div className="text-xs text-muted-foreground space-y-1.5">
                <div>
                  Showroom MTO bugün <strong className="text-foreground font-mono">18:00</strong> bitecek (geç)
                </div>
                <div>Milano gardırop normal seyir</div>
                <div>
                  Bahçeşehir Aurora <strong className="text-foreground font-mono">2 gün</strong> sonra stok bitiyor
                </div>
                <div>
                  Buffer kullanımı <strong className="text-foreground font-mono">%85</strong>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center text-primary text-2xl">→</div>
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <h4 className="text-[10px] uppercase tracking-wider text-primary font-mono mb-2">
                Senaryo sonrası
              </h4>
              <div className="text-xs text-muted-foreground space-y-1.5">
                <div>
                  Showroom MTO yarın <strong className="text-success font-mono">11:00</strong> ✓
                </div>
                <div>
                  <strong className="text-success font-mono">Aurora</strong> bugün üretime alındı, yarın sevk hazır ✓
                </div>
                <div>
                  <strong className="text-success font-mono">Bahçeşehir</strong> stoksuz kalmıyor ✓
                </div>
                <div>
                  Milano yarın <strong className="text-destructive font-mono">1sa</strong> geriye düşer
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button className="text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded border border-border hover:bg-muted">
              Geri al
            </button>
            <button className="text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded border border-border hover:bg-muted">
              5 alternatif daha
            </button>
            <button className="text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded bg-primary text-primary-foreground hover:bg-primary/90">
              Uygula
            </button>
          </div>
          <div className="mt-4 rounded-md bg-primary/10 border-l-[3px] border-primary px-3 py-2.5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-primary font-mono uppercase tracking-wider text-[10px] mb-1">
              <Sparkles className="w-3 h-3" />
              AI · Karar destek
            </div>
            Aurora stoksuzluğunun maliyeti{' '}
            <strong className="text-foreground">₺28K ciro kaybı</strong>; Showroom MTO bir gün gecikmesi{' '}
            <strong className="text-foreground">₺0 ekstra</strong> (kontrat 5 gün esnek). Senaryo net pozitif.
          </div>
        </div>
      </div>

      {/* Tetikleme kuyruğu */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Mağaza <em className="not-italic text-primary">tetikleme</em> kuyruğu
          </h3>
          <span className="text-xs text-muted-foreground">Stok &lt; 7 gün · 14 SKU × mağaza</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                SKU
              </th>
              <th className="text-left font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                Mağaza
              </th>
              <th className="text-right font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                Stok
              </th>
              <th className="text-right font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                Haftalık satış
              </th>
              <th className="text-right font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                Bitiş
              </th>
              <th className="text-left font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2 px-3">
                Üretim havuzu
              </th>
              <th className="text-left font-mono uppercase tracking-wider text-[10px] text-muted-foreground py-2">
                Aksiyon
              </th>
            </tr>
          </thead>
          <tbody>
            {tetikleme.map((t) => (
              <tr key={t.sku + t.magaza} className="border-b border-border last:border-0">
                <td className="py-2.5 font-semibold">{t.sku}</td>
                <td className="py-2.5">{t.magaza}</td>
                <td className="py-2.5 text-right tabular-nums font-mono">{t.stok}</td>
                <td className="py-2.5 text-right tabular-nums font-mono">{t.haftalik}</td>
                <td
                  className={cn(
                    'py-2.5 text-right tabular-nums font-mono font-semibold',
                    t.bitisTone === 'destructive' ? 'text-destructive' : 'text-warning'
                  )}
                >
                  {t.bitis}
                </td>
                <td className="py-2.5 px-3">
                  <span
                    className={cn(
                      'inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border',
                      havuzPill[t.havuz]
                    )}
                  >
                    {t.havuz}
                  </span>
                </td>
                <td className="py-2.5">
                  <button
                    className={cn(
                      'text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 rounded border transition-colors',
                      t.primary
                        ? 'bg-primary text-primary-foreground border-primary hover:bg-primary/90'
                        : 'border-border hover:bg-muted'
                    )}
                  >
                    {t.aksiyon}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
