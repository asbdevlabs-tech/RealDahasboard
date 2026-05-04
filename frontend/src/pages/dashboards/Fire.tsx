import { Sparkles, TrendingUp, TrendingDown, Minus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ReferenceLine, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'Toplam Fire %', deger: '3.4%', alt: 'Hedef ≤ 2.8%', delta: '+0.2pt', tone: 'warning', dir: 'down' },
  { etiket: 'Fire Maliyeti', deger: '₺142K', alt: 'Geçen ay ₺128K', delta: '+%11', tone: 'destructive', dir: 'down' },
  { etiket: 'Geri Kazanım', deger: '₺38K', alt: '%27 kurtarıldı', delta: '+₺8K', tone: 'success', dir: 'up' },
  { etiket: 'Net Fire', deger: '₺104K', alt: '%2.5 üretim', delta: '→', tone: 'muted', dir: 'flat' },
  { etiket: 'En Kötü Kanal', deger: '5.8%', alt: 'Showroom MTO', delta: '→', tone: 'warning', dir: 'flat' },
];

type Kaynak = { ad: string; tutar: string; pct: number; tone: 'destructive' | 'warning' | 'success' };

type Kanal = {
  key: string;
  ad: string;
  oran: string;
  oranTone: 'destructive' | 'warning' | 'success';
  fire: string;
  adet: string;
  detayBaslik: string;
  kaynaklar: Kaynak[];
  notTone: 'destructive' | 'warning' | 'success';
  notBaslik: string;
  notMetin: string;
  bar: string;
};

const kanallar: Kanal[] = [
  {
    key: 'store',
    ad: 'Mağaza Zinciri (12 mağaza)',
    oran: '3.1%',
    oranTone: 'warning',
    fire: '₺68K',
    adet: '412 adet',
    detayBaslik: 'Mağaza bazlı dağılım',
    kaynaklar: [
      { ad: 'İST · Bahçeşehir', tutar: '₺28K', pct: 100, tone: 'destructive' },
      { ad: 'İZM · Bornova', tutar: '₺14K', pct: 60, tone: 'warning' },
      { ad: 'ANK · Çankaya', tutar: '₺9K', pct: 38, tone: 'warning' },
      { ad: 'İST · Kadıköy', tutar: '₺6K', pct: 26, tone: 'success' },
      { ad: 'BRS · Nilüfer', tutar: '₺5K', pct: 20, tone: 'success' },
      { ad: 'Diğer 7 mağaza', tutar: '₺6K', pct: 24, tone: 'success' },
    ],
    notTone: 'destructive',
    notBaslik: 'Bahçeşehir',
    notMetin: '4 kez yanlış sipariş tahmini, iade-geri sevk döngüsü',
    bar: 'bg-purple-500/80',
  },
  {
    key: 'show',
    ad: 'Showroom Özel Sipariş (MTO)',
    oran: '5.8%',
    oranTone: 'destructive',
    fire: '₺56K',
    adet: '142 adet',
    detayBaslik: 'Showroom bazlı',
    kaynaklar: [
      { ad: 'Showroom İSTANBUL', tutar: '₺32K', pct: 100, tone: 'destructive' },
      { ad: 'Showroom ANKARA', tutar: '₺16K', pct: 50, tone: 'warning' },
      { ad: 'Showroom İZMİR', tutar: '₺8K', pct: 25, tone: 'success' },
    ],
    notTone: 'warning',
    notBaslik: 'Sebep',
    notMetin: 'Müşteri özel ölçü/kumaş + onay sonrası fikir değişikliği',
    bar: 'bg-amber-500/80',
  },
  {
    key: 'ec',
    ad: 'E-Ticaret',
    oran: '1.4%',
    oranTone: 'success',
    fire: '₺18K',
    adet: '84 adet',
    detayBaslik: 'Platform bazlı',
    kaynaklar: [
      { ad: 'Trendyol', tutar: '₺9K', pct: 100, tone: 'warning' },
      { ad: 'Hepsiburada', tutar: '₺5K', pct: 60, tone: 'success' },
      { ad: 'Kendi Site', tutar: '₺3K', pct: 35, tone: 'success' },
      { ad: 'N11 + Diğer', tutar: '₺1K', pct: 12, tone: 'success' },
    ],
    notTone: 'success',
    notBaslik: 'En verimli',
    notMetin: 'Standart SKU, sabit paket, otomatik akış',
    bar: 'bg-teal-500/80',
  },
];

const kategoriler = [
  { ad: 'Kesim Fire', deger: '₺48K', alt: '34% · CNC + Ebatlama' },
  { ad: 'Üretim Hatası', deger: '₺36K', alt: '25% · Boya + Lake' },
  { ad: 'Kalite Reddi', deger: '₺32K', alt: '23% · Final QC' },
  { ad: 'Lojistik / Sevkiyat', deger: '₺26K', alt: '18% · Hasar + iade' },
];

const trendData = [
  { ay: 'May', magaza: 3.3, showroom: 5.5, eticaret: 1.6 },
  { ay: 'Haz', magaza: 3.5, showroom: 5.2, eticaret: 1.7 },
  { ay: 'Tem', magaza: 3.4, showroom: 5.6, eticaret: 1.5 },
  { ay: 'Ağu', magaza: 3.3, showroom: 5.4, eticaret: 1.6 },
  { ay: 'Eyl', magaza: 3.1, showroom: 5.1, eticaret: 1.4 },
  { ay: 'Eki', magaza: 3.2, showroom: 5.2, eticaret: 1.5 },
  { ay: 'Kas', magaza: 3.4, showroom: 5.5, eticaret: 1.6 },
  { ay: 'Ara', magaza: 3.5, showroom: 5.7, eticaret: 1.4 },
  { ay: 'Oca', magaza: 3.3, showroom: 5.6, eticaret: 1.3 },
  { ay: 'Şub', magaza: 3.4, showroom: 5.9, eticaret: 1.4 },
  { ay: 'Mar', magaza: 3.3, showroom: 6.0, eticaret: 1.3 },
  { ay: 'Nis', magaza: 3.2, showroom: 6.2, eticaret: 1.2 },
];

type SkuRow = {
  sku: string;
  pct: string;
  pctTone: 'destructive' | 'warning' | 'muted' | 'success';
  cost: string;
  sebep: string;
  sebepTone: 'destructive' | 'warning' | 'muted' | 'success';
};

const skular: SkuRow[] = [
  { sku: "Aurora 3'lü kanepe gri", pct: '5.8%', pctTone: 'destructive', cost: '₺22K', sebep: 'Kumaş hatası', sebepTone: 'destructive' },
  { sku: 'Soho yatak başlığı bej', pct: '4.6%', pctTone: 'destructive', cost: '₺14K', sebep: 'Dikiş ret', sebepTone: 'warning' },
  { sku: 'Milano gardırop ceviz', pct: '3.8%', pctTone: 'warning', cost: '₺18K', sebep: 'Lake çatlak', sebepTone: 'warning' },
  { sku: 'Berlin TV ünitesi 200cm', pct: '3.2%', pctTone: 'warning', cost: '₺9K', sebep: 'Sevkiyat hasarı', sebepTone: 'muted' },
  { sku: 'Lina yemek masası 180', pct: '2.4%', pctTone: 'muted', cost: '₺7K', sebep: 'CNC ölçü hatası', sebepTone: 'muted' },
  { sku: 'Vega berjer krem', pct: '2.1%', pctTone: 'muted', cost: '₺6K', sebep: 'Kumaş leke', sebepTone: 'muted' },
  { sku: 'Roma çalışma masası', pct: '1.4%', pctTone: 'success', cost: '₺3K', sebep: 'Standart', sebepTone: 'success' },
  { sku: 'Tokyo yan sehpa', pct: '0.9%', pctTone: 'success', cost: '₺2K', sebep: 'Standart', sebepTone: 'success' },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  muted: 'text-muted-foreground',
};

const barTone: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
};

const noteBgTone: Record<string, string> = {
  success: 'bg-success/10 border-success',
  warning: 'bg-warning/10 border-warning',
  destructive: 'bg-destructive/10 border-destructive',
};

const channelBar: Record<string, string> = {
  store: 'before:bg-purple-500',
  show: 'before:bg-amber-500',
  ec: 'before:bg-teal-500',
};

const pillTone: Record<string, string> = {
  success: 'bg-success/15 text-success border-success/30',
  warning: 'bg-warning/15 text-warning border-warning/30',
  destructive: 'bg-destructive/15 text-destructive border-destructive/30',
  muted: 'bg-muted/40 text-muted-foreground border-border',
};

function TrendIcon({ dir }: { dir: 'up' | 'down' | 'flat' }) {
  if (dir === 'up') return <TrendingUp className="w-3 h-3" />;
  if (dir === 'down') return <TrendingDown className="w-3 h-3" />;
  return <Minus className="w-3 h-3" />;
}

export default function Fire() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Fire <em className="not-italic text-primary">haritası</em>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Hangi satış kanalı (mağaza/showroom/e-ticaret) ne kadar fire üretiyor? Hangi mağaza kötü tahmin yapıyor? Geri kazanılabilir mi? Kök neden ne?
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">NİSAN 2026 · Fire raporu</div>
          <div>Toplam fire · ₺142K</div>
          <div>Üretim cirosunun %3.4'ü</div>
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
          Fire Kök-Neden Analizi
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <strong>Showroom MTO siparişlerinde fire %5.8</strong> — özel ölçü/renk kombinasyonları nedeniyle prototip yaklaşımı gerektiriyor.{' '}
          <strong>Bahçeşehir mağazası tahmini son 60 günde 4 kez tutmadı</strong>, üretim → sevk → iade döngüsü ₺28K fire üretti.{' '}
          <strong>E-ticaret %1.4 ile en iyi</strong>, çünkü standart SKU + paketleme aynı.{' '}
          <strong>Geri kazanım potansiyeli ₺18K daha</strong>: kalan parçalar Tokyo sehpa ve çekmece tabanına aktarılabilir.
        </p>
      </div>

      {/* Channel breakdown */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Kanal <em className="not-italic text-primary">×</em> kaynak fire haritası
          </h3>
          <span className="text-xs text-muted-foreground">Hangi kanal ne kadar fire üretti</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {kanallar.map((kanal) => (
            <div
              key={kanal.key}
              className={cn(
                'relative rounded-lg border border-border bg-background/50 p-5 pl-6 overflow-hidden',
                'before:content-[""] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1',
                channelBar[kanal.key]
              )}
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
                {kanal.ad}
              </div>
              <div className={cn('text-4xl font-bold leading-none', toneClass[kanal.oranTone])}>
                {kanal.oran}
              </div>
              <div className="text-xs font-mono text-muted-foreground mt-2">
                Fire · <strong className="text-foreground">{kanal.fire}</strong> · {kanal.adet}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-3">
                  {kanal.detayBaslik}
                </div>
                <div className="space-y-1.5">
                  {kanal.kaynaklar.map((s) => (
                    <div key={s.ad} className="flex items-center justify-between gap-2 text-xs py-1">
                      <span className="text-muted-foreground flex-1 min-w-0 truncate">{s.ad}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1 rounded bg-muted/40 overflow-hidden">
                          <div
                            className={cn('h-full', barTone[s.tone])}
                            style={{ width: `${s.pct}%` }}
                          />
                        </div>
                        <span
                          className={cn(
                            'font-mono text-[11px] w-12 text-right tabular-nums',
                            s.tone === 'destructive' && 'text-destructive font-semibold'
                          )}
                        >
                          {s.tutar}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className={cn(
                    'mt-3 px-3 py-2 border-l-2 text-[11px] text-muted-foreground rounded-sm',
                    noteBgTone[kanal.notTone]
                  )}
                >
                  <strong className={toneClass[kanal.notTone]}>{kanal.notBaslik}</strong> — {kanal.notMetin}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Fire <em className="not-italic text-primary">kategorileri</em>
          </h3>
          <span className="text-xs text-muted-foreground">Üretim aşamasına göre</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden">
          {kategoriler.map((c) => (
            <div key={c.ad} className="bg-card p-5">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
                {c.ad}
              </div>
              <div className="text-2xl font-bold leading-none">{c.deger}</div>
              <div className="text-[11px] font-mono text-muted-foreground mt-2">{c.alt}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Trend + Top SKU */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Fire <em className="not-italic text-primary">trend</em> · 12 ay
            </h3>
            <span className="text-xs text-muted-foreground">Aylık % oranı</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 12, left: -10, bottom: 4 }}>
                <CartesianGrid stroke="hsl(var(--border))" strokeDasharray="2 4" vertical={false} />
                <XAxis
                  dataKey="ay"
                  tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))', fontFamily: 'monospace' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))', fontFamily: 'monospace' }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 7]}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    fontSize: 11,
                  }}
                />
                <ReferenceLine y={2.8} stroke="hsl(var(--success))" strokeDasharray="4 4" label={{ value: '2.8% hedef', fontSize: 9, fill: 'hsl(var(--success))', position: 'right' }} />
                <Line type="monotone" dataKey="magaza" name="Mağaza" stroke="rgb(168 85 247)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="showroom" name="Showroom" stroke="rgb(245 158 11)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="eticaret" name="E-Ticaret" stroke="rgb(20 184 166)" strokeWidth={2} dot={false} />
                <Legend wrapperStyle={{ fontSize: 10, fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              En çok <em className="not-italic text-primary">fire üreten</em> SKU
            </h3>
            <span className="text-xs text-muted-foreground">Top 8 · son 90 gün</span>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground font-mono uppercase tracking-wider text-[10px]">
                <th className="py-2 pr-3">SKU</th>
                <th className="py-2 pr-3 text-right">Fire %</th>
                <th className="py-2 pr-3 text-right">Maliyet</th>
                <th className="py-2">Ana sebep</th>
              </tr>
            </thead>
            <tbody>
              {skular.map((r) => (
                <tr key={r.sku} className="border-b border-border last:border-0">
                  <td className="py-2.5 pr-3">{r.sku}</td>
                  <td className={cn('py-2.5 pr-3 text-right tabular-nums font-semibold', toneClass[r.pctTone])}>
                    {r.pct}
                  </td>
                  <td className="py-2.5 pr-3 text-right tabular-nums text-muted-foreground">{r.cost}</td>
                  <td className="py-2.5">
                    <span
                      className={cn(
                        'inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider',
                        pillTone[r.sebepTone]
                      )}
                    >
                      {r.sebep}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 rounded-md bg-success/10 border-l-[3px] border-success px-3 py-2.5 text-xs text-muted-foreground inline-flex items-start gap-2 w-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-success flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-success font-semibold uppercase tracking-wider mb-0.5">Geri Kazanım</div>
              ₺38K geri kazanıldı (%27). Hedef: kalan parçalar Tokyo sehpa ve çekmece tabanına aktarılarak{' '}
              <strong className="text-foreground">+₺18K</strong> ek kurtarma.
            </div>
          </div>
        </div>
      </div>

      {/* Action callout */}
      <div className="rounded-xl border border-warning/30 bg-warning/5 p-4 flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
        <div className="text-sm text-foreground/90">
          <strong className="text-warning">Aksiyon</strong> — Bahçeşehir tahmin doğruluğu eğitime alınmalı; Showroom MTO için onay-sonrası değişiklik kuralı sıkılaştırılmalı.
        </div>
      </div>
    </div>
  );
}
