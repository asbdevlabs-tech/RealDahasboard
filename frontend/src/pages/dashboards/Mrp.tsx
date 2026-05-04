import { Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/cn';

type Tone = 'success' | 'warning' | 'destructive' | 'info' | 'muted';

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  info: 'text-primary',
  muted: 'text-muted-foreground',
};

const fillClass: Record<string, string> = {
  destructive: 'bg-destructive/50',
  warning: 'bg-warning/50',
  success: 'bg-success/50',
  info: 'bg-primary/40',
};

const pillClass: Record<string, string> = {
  destructive: 'bg-destructive/15 text-destructive border-destructive/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  success: 'bg-success/15 text-success border-success/30',
  info: 'bg-primary/15 text-primary border-primary/30',
  muted: 'bg-muted/40 text-muted-foreground border-border',
};

const kpiler = [
  { etiket: 'Min Altı SKU', deger: '5', alt: 'Acil sipariş', delta: '+2', tone: 'destructive' as Tone, dir: 'down' },
  { etiket: 'Reorder Noktası Yakın', deger: '12', alt: '3 gün içinde', delta: '→', tone: 'warning' as Tone, dir: 'flat' },
  { etiket: 'Toplam Stok Değeri', deger: '₺3.8M', alt: 'Hedef ≤ ₺4.2M', delta: '−%4', tone: 'success' as Tone, dir: 'up' },
  { etiket: 'Stok Devir Hızı', deger: '4.2×/yıl', alt: 'Hedef ≥ 4.0', delta: '+0.3', tone: 'success' as Tone, dir: 'up' },
  { etiket: 'Aging (90+ gün)', deger: '₺420K', alt: '%11 toplam', delta: '+₺28K', tone: 'warning' as Tone, dir: 'down' },
];

const stoklar = [
  { ad: 'Sünger 35 dansite (40kg blok)', kod: 'HAM-SUN-D35 · A sınıfı', mevcut: '8 blok', mevcutTone: 'destructive' as Tone, minMax: 'min: 25 · max: 80', minPct: 31, maxPct: 100, fill: 10, fillTone: 'destructive' as Tone, pill: '2 gün', pillTone: 'destructive' as Tone },
  { ad: 'MDF Lake gri 18mm (m²)', kod: 'HAM-MDF-L18-GRI · A sınıfı', mevcut: '38 m²', mevcutTone: 'destructive' as Tone, minMax: 'min: 60 · max: 240', minPct: 25, maxPct: 100, fill: 16, fillTone: 'destructive' as Tone, pill: '3 gün', pillTone: 'destructive' as Tone },
  { ad: 'Edge bant 1mm — beyaz', kod: 'HAM-EDG-1WH · B sınıfı', mevcut: '12 m', mevcutTone: 'destructive' as Tone, minMax: 'min: 80 · max: 400', minPct: 20, maxPct: 100, fill: 3, fillTone: 'destructive' as Tone, pill: 'Bugün', pillTone: 'destructive' as Tone },
  { ad: 'Şönil kumaş — krem', kod: 'HAM-KMS-SNL-KRM · B sınıfı', mevcut: '68 m', mevcutTone: 'warning' as Tone, minMax: 'min: 50 · max: 200', minPct: 25, maxPct: 100, fill: 34, fillTone: 'warning' as Tone, pill: '5 gün', pillTone: 'warning' as Tone },
  { ad: 'Yatak yayı seti — 90×190', kod: 'HAM-YAY-90190 · A sınıfı', mevcut: '42 set', mevcutTone: 'warning' as Tone, minMax: 'min: 30 · max: 120', minPct: 25, maxPct: 100, fill: 35, fillTone: 'warning' as Tone, pill: '6 gün', pillTone: 'warning' as Tone },
  { ad: 'Minifix vida 5mm (set)', kod: 'SRF-MNF-5MM · C sınıfı', mevcut: '2.840 set', mevcutTone: 'success' as Tone, minMax: 'min: 800 · max: 5000', minPct: 16, maxPct: 100, fill: 57, fillTone: 'success' as Tone, pill: 'Normal', pillTone: 'success' as Tone },
  { ad: 'Sunta 18mm — natürel', kod: 'HAM-SUN-18-NTR · A sınıfı', mevcut: '320 m²', mevcutTone: 'info' as Tone, minMax: 'min: 80 · max: 280', minPct: 22, maxPct: 78, fill: 100, fillTone: 'info' as Tone, pill: 'Aşırı', pillTone: 'info' as Tone },
];

const oneriler = [
  { ad: 'Sünger 35 dansite — 60 blok', meta: 'Sünger A.Ş.', detay: '5 gün lead · ₺142/blok · ₺8.520', dueLabel: 'BUGÜN', dueAlt: 'Sipariş aç', dueTone: 'destructive' as Tone, primary: true, accent: 'destructive' as Tone },
  { ad: 'MDF Lake gri 18mm — 200 m²', meta: 'Kastamonu Ent.', detay: '7 gün lead · ₺412/m² · ₺82.400', dueLabel: 'BUGÜN', dueAlt: 'Sipariş aç', dueTone: 'destructive' as Tone, primary: true, accent: 'destructive' as Tone },
  { ad: 'Edge bant 1mm beyaz — 1.500 m', meta: 'Düzce Edge', detay: '2 gün lead · ₺18/m · ₺27.000', dueLabel: 'BUGÜN', dueAlt: 'Hızlı kargo', dueTone: 'warning' as Tone, primary: true, accent: 'warning' as Tone },
  { ad: 'Şönil kumaş krem — 250 m', meta: 'Bursa Tekstil', detay: '4 gün lead · ₺186/m · ₺46.500', dueLabel: '3 GÜN', dueAlt: 'İçinde aç', dueTone: 'muted' as Tone, primary: false, accent: 'success' as Tone },
  { ad: 'Yatak yayı 90×190 — 80 set', meta: 'Yay-Tek', detay: '6 gün lead · ₺520/set · ₺41.600', dueLabel: '4 GÜN', dueAlt: 'İçinde aç', dueTone: 'muted' as Tone, primary: false, accent: 'success' as Tone },
];

const accentBorder: Record<string, string> = {
  destructive: 'border-l-destructive',
  warning: 'border-l-warning',
  success: 'border-l-success',
};

const abc = [
  { letter: 'A', desc: 'Yüksek değer', sku: '32 SKU', skuPct: '(%13)', ciro: '%72', not: 'Sıkı takip', tone: 'destructive' as Tone },
  { letter: 'B', desc: 'Orta değer', sku: '68 SKU', skuPct: '(%28)', ciro: '%21', not: 'Periyodik', tone: 'warning' as Tone },
  { letter: 'C', desc: 'Düşük değer', sku: '147 SKU', skuPct: '(%59)', ciro: '%7', not: 'Toplu sipariş', tone: 'muted' as Tone },
];

const abcAccent: Record<string, string> = {
  destructive: 'before:bg-destructive',
  warning: 'before:bg-warning',
  muted: 'before:bg-muted-foreground',
};

const kalanlar = [
  { ad: 'MDF Lake parça (40-80cm)', miktar: '42', deger: '₺3.4K', kullanim: 'Tokyo sehpa', kullanimTone: 'success' as Tone },
  { ad: 'Sunta 18mm artık', miktar: '68', deger: '₺2.8K', kullanim: 'Çekmece tabanı', kullanimTone: 'success' as Tone },
  { ad: 'Sünger artık (kg)', miktar: '28', deger: '₺1.4K', kullanim: 'Yastık dolgusu', kullanimTone: 'warning' as Tone },
  { ad: 'Kumaş şönil parçaları', miktar: '14', deger: '₺840', kullanim: 'Numune', kullanimTone: 'muted' as Tone },
];

const aging = [
  { ad: 'Tokyo yan sehpa — 8 mağaza', stok: '240', yas: '142', yasTone: 'destructive' as Tone, deger: '₺192K', sebep: 'Yavaşlayan trend', sebepTone: 'warning' as Tone, aksiyon: 'Outlet kampanyası' },
  { ad: 'Berlin TV ünitesi 200cm', stok: '68', yas: '118', yasTone: 'destructive' as Tone, deger: '₺96K', sebep: 'Renk modası', sebepTone: 'warning' as Tone, aksiyon: 'Renk değişimi' },
  { ad: 'Bahçe takım — natural', stok: '42', yas: '95', yasTone: 'warning' as Tone, deger: '₺78K', sebep: 'Sezon sonu', sebepTone: 'muted' as Tone, aksiyon: 'İndirim' },
  { ad: 'Sunta 18mm natural (m²)', stok: '320', yas: '90', yasTone: 'warning' as Tone, deger: '₺54K', sebep: 'Aşırı sipariş', sebepTone: 'muted' as Tone, aksiyon: 'Üretime al' },
];

export default function Mrp() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">MRP <em className="not-italic text-primary">&</em> stok uyarıları</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hammadde, yarı mamul ve mamul stokları, min-max kuralları, ABC sınıfı, MRP önerileri ve geri kazanılabilir kalan parça envanteri.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">MRP RUN · Bu sabah 06:00</div>
          <div>247 SKU · 5 kritik</div>
          <div>Gelecek run · Yarın 06:00</div>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className={cn('text-3xl font-bold leading-none', toneClass[k.tone])}>{k.deger}</div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <span className="text-muted-foreground">{k.alt}</span>
              <span className={cn('inline-flex items-center gap-1 font-semibold', toneClass[k.tone])}>
                {k.dir === 'up' ? <TrendingUp className="w-3 h-3" /> : k.dir === 'down' ? <TrendingDown className="w-3 h-3" /> : <span className="w-3" />}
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
          MRP Sabah Uyarısı
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <strong>Sünger 35 dansite</strong> stoku <strong>2 gün</strong> içinde minimum altına düşecek; tedarikçi ortalama 5 gün — bugün sipariş açılmazsa Aurora ve Vega üretimi 3 gün durur. <strong>MDF Lake gri</strong> 18mm Showroom MTO için yeterli ama Milano gardırop için <strong>22 m²</strong> eksik. <strong>1mm Edge bant</strong> bugün öğleden sonra biter.
        </p>
      </div>

      {/* Critical alerts */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Kritik <em className="not-italic text-primary">stok</em> uyarıları</h3>
          <span className="text-xs text-muted-foreground">Min altı + reorder yakın</span>
        </div>
        <div>
          {stoklar.map((s) => (
            <div key={s.kod} className="grid grid-cols-1 md:grid-cols-[1fr_120px_1fr_70px] gap-3.5 items-center py-3 border-b border-border last:border-0">
              <div>
                <div className="text-sm font-medium">{s.ad}</div>
                <div className="font-mono text-[10px] text-muted-foreground mt-0.5">{s.kod}</div>
              </div>
              <div className="font-mono text-xs text-right">
                <span className={toneClass[s.mevcutTone]}>{s.mevcut}</span>
                <small className="block text-[10px] text-muted-foreground mt-0.5">{s.minMax}</small>
              </div>
              <div className="relative h-6 bg-background border border-border rounded overflow-hidden">
                <div className={cn('h-full', fillClass[s.fillTone])} style={{ width: `${s.fill}%` }} />
                <div className="absolute top-0 bottom-0 w-px bg-destructive" style={{ left: `${s.minPct}%` }} />
                <div className="absolute top-0 bottom-0 w-px bg-success" style={{ left: `${s.maxPct}%` }} />
              </div>
              <span className={cn('text-[10px] uppercase tracking-wider font-mono px-2 py-1 rounded border text-center', pillClass[s.pillTone])}>
                {s.pill}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* MRP suggestions + ABC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">MRP <em className="not-italic text-primary">sipariş</em> önerileri</h3>
            <span className="text-xs text-muted-foreground">Otomatik hesap · onay bekliyor</span>
          </div>
          <div className="space-y-2">
            {oneriler.map((o) => (
              <div
                key={o.ad}
                className={cn(
                  'bg-background border border-border border-l-[3px] rounded grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3.5 items-center px-4 py-3',
                  accentBorder[o.accent],
                )}
              >
                <div>
                  <div className="text-sm font-medium">{o.ad}</div>
                  <div className="font-mono text-[11px] text-muted-foreground mt-1">
                    Tedarikçi · <strong className="text-foreground">{o.meta}</strong> · {o.detay}
                  </div>
                </div>
                <div className={cn('font-mono text-xs text-right', toneClass[o.dueTone])}>
                  {o.dueLabel}
                  <small className="block text-[10px] text-muted-foreground mt-0.5">{o.dueAlt}</small>
                </div>
                <button
                  className={cn(
                    'text-[11px] font-mono uppercase tracking-wider px-3 py-2 rounded border transition',
                    o.primary
                      ? 'bg-primary text-primary-foreground border-primary hover:opacity-90'
                      : 'bg-card border-border text-foreground hover:bg-background',
                  )}
                >
                  {o.primary ? 'PO oluştur' : 'İncele'}
                </button>
              </div>
            ))}
          </div>
          <div className="mt-3.5 flex justify-between items-center px-3.5 py-3 bg-background border border-border rounded">
            <div className="text-xs text-muted-foreground">
              <strong className="text-foreground">5 öneri · ₺206K</strong> tutarında · onayla → otomatik PO
            </div>
            <button className="text-[11px] font-mono uppercase tracking-wider px-3 py-2 rounded bg-primary text-primary-foreground border border-primary hover:opacity-90 transition">
              Toplu Onayla
            </button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">ABC <em className="not-italic text-primary">analizi</em></h3>
            <span className="text-xs text-muted-foreground">Pareto · 247 SKU</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {abc.map((a) => (
              <div
                key={a.letter}
                className={cn(
                  'relative bg-background border border-border rounded p-4 pl-5 before:content-[""] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px]',
                  abcAccent[a.tone],
                )}
              >
                <div className={cn('text-4xl font-bold leading-none tracking-tight', toneClass[a.tone])}>{a.letter}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-1.5">{a.desc}</div>
                <div className="mt-3 pt-3 border-t border-border space-y-1 font-mono text-[11px] text-muted-foreground">
                  <div>
                    <strong className="text-foreground">{a.sku}</strong> {a.skuPct}
                  </div>
                  <div>
                    Ciro · <strong className="text-foreground">{a.ciro}</strong>
                  </div>
                  <div>{a.not}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between mb-3">
              <h4 className="text-sm font-semibold">Geri <em className="not-italic text-primary">kazanılabilir</em> kalan parça</h4>
            </div>
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="py-2 font-normal">Parça</th>
                  <th className="py-2 font-normal text-right">Miktar</th>
                  <th className="py-2 font-normal text-right">Değer</th>
                  <th className="py-2 font-normal">Kullanım</th>
                </tr>
              </thead>
              <tbody>
                {kalanlar.map((k) => (
                  <tr key={k.ad} className="border-b border-border last:border-0">
                    <td className="py-2.5">{k.ad}</td>
                    <td className="py-2.5 text-right tabular-nums font-mono">{k.miktar}</td>
                    <td className="py-2.5 text-right tabular-nums font-mono">{k.deger}</td>
                    <td className="py-2.5">
                      <span className={cn('text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border', pillClass[k.kullanimTone])}>
                        {k.kullanim}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Toplam geri kazanım potansiyeli · ₺8.4K
            </div>
          </div>
        </div>
      </div>

      {/* Aging stock */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Eskiyenler <em className="not-italic text-primary">·</em> aging stock analizi</h3>
          <span className="text-xs text-muted-foreground">90+ gün depo'da bekleyen</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left font-mono text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border">
              <th className="py-2 font-normal">SKU / Mamul</th>
              <th className="py-2 font-normal text-right">Stok</th>
              <th className="py-2 font-normal text-right">Yaş (gün)</th>
              <th className="py-2 font-normal text-right">Stok değeri</th>
              <th className="py-2 font-normal">Sebep</th>
              <th className="py-2 font-normal">Aksiyon</th>
            </tr>
          </thead>
          <tbody>
            {aging.map((a) => (
              <tr key={a.ad} className="border-b border-border last:border-0">
                <td className="py-3">
                  <strong>{a.ad}</strong>
                </td>
                <td className="py-3 text-right tabular-nums font-mono">{a.stok}</td>
                <td className={cn('py-3 text-right tabular-nums font-mono', toneClass[a.yasTone])}>{a.yas}</td>
                <td className="py-3 text-right tabular-nums font-mono">{a.deger}</td>
                <td className="py-3">
                  <span className={cn('text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border', pillClass[a.sebepTone])}>
                    {a.sebep}
                  </span>
                </td>
                <td className="py-3">
                  <button className="text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 rounded bg-card border border-border hover:bg-background transition">
                    {a.aksiyon}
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
