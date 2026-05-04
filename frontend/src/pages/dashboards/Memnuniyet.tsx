import { Sparkles, TrendingUp, TrendingDown, Minus, Star, CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'NPS', deger: '68', alt: 'Hedef ≥ 60', delta: '+4', tone: 'success', dir: 'up' },
  { etiket: 'Ortalama Puan', deger: '4.6', suff: '/5', alt: '1.247 değerlendirme', delta: '+0.2', tone: 'success', dir: 'up' },
  { etiket: 'İade Oranı', deger: '2.8%', alt: 'Hedef ≤ 3%', delta: '+0.4pt', tone: 'warning', dir: 'down' },
  { etiket: 'Açık SSH Talebi', deger: '23', alt: '5 kritik öncelik', delta: '+3', tone: 'destructive', dir: 'down' },
  { etiket: 'Çözüm Süresi', deger: '3.2', suff: ' gün', alt: 'Hedef ≤ 5 gün', delta: '−0.8', tone: 'success', dir: 'up' },
];

const npsBreakdown = [
  { ad: 'Promoter', tone: 'success' as const, pct: 76, count: 313 },
  { ad: 'Passive', tone: 'muted' as const, pct: 16, count: 66 },
  { ad: 'Detractor', tone: 'destructive' as const, pct: 8, count: 33 },
];

const npsKanal = [
  { ad: 'Mağaza', val: 72, tone: 'success' as const },
  { ad: 'Showroom', val: 81, tone: 'success' as const },
  { ad: 'E-Ticaret', val: 56, tone: 'warning' as const },
];

const ticketHucreler = [
  { ad: 'Yeni', deger: '8', alt: 'Bugün açıldı', tone: 'destructive' as const },
  { ad: 'İşlemde', deger: '15', alt: 'Ortalama 1.4 gün', tone: 'warning' as const },
  { ad: 'Servisle Çıktı', deger: '7', alt: 'Saha ekibinde', tone: 'muted' as const },
  { ad: 'Çözüldü · 7 gün', deger: '42', alt: '%96 müşteri memnun', tone: 'success' as const },
];

type KategoriRow = {
  ad: string;
  count: number;
  pill: string;
  pillTone: 'success' | 'warning' | 'destructive' | 'muted';
};

const kategoriler: KategoriRow[] = [
  { ad: 'Garanti talebi (mekanik)', count: 14, pill: '2.1 gün ort.', pillTone: 'warning' },
  { ad: 'Sevkiyat hasarı', count: 9, pill: 'Servis', pillTone: 'destructive' },
  { ad: 'Yedek parça talebi', count: 12, pill: 'Stoktan', pillTone: 'success' },
  { ad: 'Montaj sonrası şikayet', count: 7, pill: 'Servis', pillTone: 'warning' },
  { ad: 'Renk/desen farkı', count: 5, pill: 'İade/değişim', pillTone: 'muted' },
  { ad: 'Bilgi/danışma', count: 18, pill: 'Aynı gün', pillTone: 'success' },
];

type Yorum = {
  yildiz: number;
  kaynak: string;
  metin: string;
  urun: string;
  zaman: string;
  meta: string;
  metaTone?: 'success' | 'warning' | 'destructive';
  border: 'success' | 'warning' | 'destructive';
};

const yorumlar: Yorum[] = [
  {
    yildiz: 5,
    kaynak: 'Trendyol · Mehmet K.',
    metin: '"Aurora 3\'lü kanepe gri tam istediğim gibi geldi. Sevkiyat hızı süper, montaj ekibi profesyonel. Kumaş kalitesi resimde göründüğünden daha iyi."',
    urun: "Aurora 3'lü kanepe",
    zaman: '2 gün önce',
    meta: '✓ Doğrulanmış',
    metaTone: 'success',
    border: 'success',
  },
  {
    yildiz: 5,
    kaynak: 'Google · Ayşe T.',
    metin: '"Showroom\'daki hizmet ve ürünler çok güzel. Yatak odası takımı şu ana kadar gördüğümüz en kaliteliydi. Teşekkürler."',
    urun: 'Soho yatak takımı',
    zaman: '5 gün önce',
    meta: 'İSTANBUL Showroom',
    border: 'success',
  },
  {
    yildiz: 2,
    kaynak: 'Trendyol · Selim D.',
    metin: '"Kanepe sünger fazla sert geldi, oturmak zor. Geçen sene aldığımız aynı modelden çok farklı. Kalite düşmüş gibi."',
    urun: "Aurora 3'lü kanepe",
    zaman: '3 gün önce',
    meta: '⚠ İncelendi',
    metaTone: 'warning',
    border: 'destructive',
  },
  {
    yildiz: 3,
    kaynak: 'Hepsiburada · Filiz B.',
    metin: '"Ürün güzel ama sevkiyat 9 gün sürdü, web sitesinde 5 gün yazıyordu. Bilgilendirme de geç oldu."',
    urun: 'Berlin TV ünitesi',
    zaman: '1 hafta önce',
    meta: '→ Lojistik',
    metaTone: 'warning',
    border: 'warning',
  },
];

const iadeNedenleri = [
  { ad: 'Renk / desen farklı geldi', vaka: 38, pct: 27, bar: 100 },
  { ad: 'Boyut beklenenden farklı', vaka: 28, pct: 20, bar: 74 },
  { ad: 'Sevkiyat hasarı', vaka: 22, pct: 15, bar: 58 },
  { ad: 'Üretim hatası (dikiş, lake vs.)', vaka: 19, pct: 13, bar: 50 },
  { ad: 'Cayma hakkı (e-tic.)', vaka: 16, pct: 11, bar: 42 },
  { ad: 'Yanlış model gönderildi', vaka: 11, pct: 8, bar: 29 },
  { ad: 'Müşteri fikir değişikliği', vaka: 8, pct: 6, bar: 21 },
];

type UrunRow = {
  urun: string;
  sikayet: number;
  sikayetTone: 'destructive' | 'warning' | 'success' | 'muted';
  garanti: number;
  memnuniyet: string;
  sorun: string;
  sorunTone: 'destructive' | 'warning' | 'muted' | 'success';
  uretim: string;
  aksiyon: string;
};

const urunler: UrunRow[] = [
  {
    urun: "Aurora 3'lü kanepe",
    sikayet: 14,
    sikayetTone: 'destructive',
    garanti: 8,
    memnuniyet: '4.2 / 5',
    sorun: 'Sünger sertliği',
    sorunTone: 'destructive',
    uretim: 'Sünger D40 → D35 değişimi',
    aksiyon: 'Spec gözden geç',
  },
  {
    urun: 'Soho yatak başlığı',
    sikayet: 9,
    sikayetTone: 'warning',
    garanti: 5,
    memnuniyet: '4.4 / 5',
    sorun: 'Dikiş ayrılması',
    sorunTone: 'warning',
    uretim: 'Yeni döşeme tedarikçi',
    aksiyon: 'Dikiş kalite kontrol',
  },
  {
    urun: 'Berlin TV ünitesi',
    sikayet: 7,
    sikayetTone: 'warning',
    garanti: 3,
    memnuniyet: '4.3 / 5',
    sorun: 'Sevk hasarı',
    sorunTone: 'warning',
    uretim: 'Paketleme + lojistik',
    aksiyon: 'Paket güçlendir',
  },
  {
    urun: 'Milano gardırop',
    sikayet: 5,
    sikayetTone: 'muted',
    garanti: 2,
    memnuniyet: '4.6 / 5',
    sorun: 'Lake çatlağı',
    sorunTone: 'muted',
    uretim: 'Lake hattı kuruma süresi',
    aksiyon: 'Lake bölümüne ilet',
  },
  {
    urun: 'Lina yemek masası',
    sikayet: 2,
    sikayetTone: 'success',
    garanti: 1,
    memnuniyet: '4.8 / 5',
    sorun: 'Çok az',
    sorunTone: 'success',
    uretim: '—',
    aksiyon: '—',
  },
  {
    urun: 'Vega berjer',
    sikayet: 3,
    sikayetTone: 'success',
    garanti: 1,
    memnuniyet: '4.7 / 5',
    sorun: 'Düşük',
    sorunTone: 'success',
    uretim: '—',
    aksiyon: '—',
  },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  muted: 'text-muted-foreground',
};

const fillTone: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  muted: 'bg-muted-foreground/50',
};

const borderTone: Record<string, string> = {
  success: 'border-l-success',
  warning: 'border-l-warning',
  destructive: 'border-l-destructive',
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

function Stars({ count }: { count: number }) {
  return (
    <div className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            'w-3.5 h-3.5',
            i <= count ? 'fill-warning text-warning' : 'text-muted-foreground/40'
          )}
        />
      ))}
    </div>
  );
}

export default function Memnuniyet() {
  const npsValue = 68;
  const circumference = 2 * Math.PI * 60;
  const npsDash = (npsValue / 100) * circumference;

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Müşteri <em className="not-italic text-primary">memnuniyeti</em>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            NPS, ürün puanları, satış sonrası hizmet (SSH) talepleri, garanti, iade sebepleri ve sosyal medya yorumları. Sorun → kök neden → ürün/üretim ile ilişkilendirme.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">SON 90 GÜN</div>
          <div>412 anket · 86 yorum</div>
          <div>Sahip · Müşteri Hizmetleri</div>
        </div>
      </header>

      {/* KPI */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className="text-3xl font-bold leading-none">
              {k.deger}
              {k.suff && <span className="text-base text-muted-foreground font-normal">{k.suff}</span>}
            </div>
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
          Müşteri İçgörüsü
        </div>
        <p className="text-sm leading-relaxed text-foreground/90">
          <strong>Aurora kanepe gri</strong> son 30 gün yorumlarında <strong>"sünger çok sert"</strong> kalıbı 8 kez geçti — D40 dansite spec'inde olabilir, dikkat.{' '}
          <strong>Soho yatak başlığında dikiş ayrılması</strong> 4 farklı müşteriden geldi, döşeme bölümünden tedarikçi değişikliği yapıldı mı?{' '}
          <strong>Trendyol puanı son 14 günde 4.4 → 4.7</strong> — yeni sevkiyat süresi iyileştirmesi etkisini gösteriyor.
        </p>
      </div>

      {/* NPS + Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              NPS <em className="not-italic text-primary">dağılımı</em>
            </h3>
            <span className="text-xs text-muted-foreground">412 ankette ölçüm</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-36 h-36 flex-shrink-0">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                <circle cx="70" cy="70" r="60" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                <circle
                  cx="70"
                  cy="70"
                  r="60"
                  fill="none"
                  stroke="hsl(var(--success))"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${npsDash} ${circumference}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-5xl font-bold leading-none text-success">{npsValue}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mt-1.5">
                  NPS Skoru
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-2.5">
              {npsBreakdown.map((s) => (
                <div key={s.ad} className="grid grid-cols-[80px_1fr_70px] gap-3 items-center">
                  <div className={cn('text-xs font-mono uppercase tracking-wider', toneClass[s.tone])}>
                    {s.ad}
                  </div>
                  <div className="h-4 rounded bg-background border border-border overflow-hidden">
                    <div className={cn('h-full', fillTone[s.tone])} style={{ width: `${s.pct}%` }} />
                  </div>
                  <div className="text-xs font-mono text-right tabular-nums">
                    {s.pct}% · {s.count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-border">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-3">
              Kanal bazlı NPS
            </div>
            <div className="space-y-2">
              {npsKanal.map((k) => (
                <div key={k.ad} className="grid grid-cols-[100px_1fr_50px] gap-3 items-center">
                  <div className="text-xs">{k.ad}</div>
                  <div className="h-4 rounded bg-background border border-border overflow-hidden">
                    <div className={cn('h-full', fillTone[k.tone])} style={{ width: `${k.val}%` }} />
                  </div>
                  <div className="text-xs font-mono text-right tabular-nums">{k.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              SSH <em className="not-italic text-primary">ticket</em> durumu
            </h3>
            <span className="text-xs text-muted-foreground">Açık + bu hafta kapanan</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden">
            {ticketHucreler.map((t) => (
              <div key={t.ad} className="bg-card p-4 cursor-pointer hover:bg-muted/30 transition-colors">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
                  {t.ad}
                </div>
                <div className={cn('text-3xl font-bold leading-none', toneClass[t.tone])}>{t.deger}</div>
                <div className="text-[11px] text-muted-foreground mt-2">{t.alt}</div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono mb-3">
              Kategori Dağılımı
            </div>
            <table className="w-full text-xs">
              <tbody>
                {kategoriler.map((c) => (
                  <tr key={c.ad} className="border-b border-border last:border-0">
                    <td className="py-2.5">{c.ad}</td>
                    <td className="py-2.5 text-right tabular-nums font-medium pr-3">{c.count}</td>
                    <td className="py-2.5 text-right">
                      <span
                        className={cn(
                          'inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider',
                          pillTone[c.pillTone]
                        )}
                      >
                        {c.pill}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Reviews + Return reasons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Son <em className="not-italic text-primary">yorumlar</em>
            </h3>
            <span className="text-xs text-muted-foreground">Google + Trendyol + Hepsiburada</span>
          </div>
          <div className="space-y-3">
            {yorumlar.map((y, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-lg border border-border bg-background/50 px-4 py-3 border-l-[3px]',
                  borderTone[y.border]
                )}
              >
                <div className="flex justify-between items-baseline mb-2">
                  <Stars count={y.yildiz} />
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                    {y.kaynak}
                  </div>
                </div>
                <p className="text-xs italic text-muted-foreground leading-relaxed">{y.metin}</p>
                <div className="mt-2.5 flex flex-wrap gap-3 text-[10px] uppercase tracking-wider font-mono text-muted-foreground">
                  <span className={y.border === 'destructive' ? 'text-destructive' : ''}>{y.urun}</span>
                  <span>{y.zaman}</span>
                  <span className={y.metaTone ? toneClass[y.metaTone] : ''}>{y.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              İade <em className="not-italic text-primary">&</em> değişim sebepleri
            </h3>
            <span className="text-xs text-muted-foreground">Son 90 gün · 142 vaka</span>
          </div>
          <div className="space-y-1">
            {iadeNedenleri.map((r) => (
              <div
                key={r.ad}
                className="grid grid-cols-[1fr_auto_100px_40px] gap-3 items-center py-2.5 border-b border-border last:border-0"
              >
                <div className="text-xs font-medium">{r.ad}</div>
                <div className="text-[11px] font-mono text-muted-foreground tabular-nums">{r.vaka} vaka</div>
                <div className="h-1.5 rounded bg-background border border-border overflow-hidden">
                  <div className="h-full bg-destructive/70" style={{ width: `${r.bar}%` }} />
                </div>
                <div className="text-xs font-mono text-right tabular-nums">{r.pct}%</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-md bg-destructive/10 border-l-[3px] border-destructive px-3 py-2.5 text-xs text-muted-foreground inline-flex items-start gap-2 w-full">
            <AlertTriangle className="w-3.5 h-3.5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-destructive font-semibold uppercase tracking-wider mb-0.5">Aksiyon</div>
              Renk/desen farkı %27. Web ve katalog görselleri yenilenmeli, kumaş paleti tutarlılığı kontrol edilmeli. Düzeltme tahmini etki:{' '}
              <strong className="text-foreground">−₺18K aylık iade</strong>.
            </div>
          </div>
        </div>
      </div>

      {/* Product issue map */}
      <div className="bg-card border border-border rounded-xl p-5 overflow-x-auto">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Ürün <em className="not-italic text-primary">×</em> şikayet & garanti haritası
          </h3>
          <span className="text-xs text-muted-foreground">Üretim ile ilişkilendirilmiş — kök neden takibi</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground font-mono uppercase tracking-wider text-[10px]">
              <th className="py-2 pr-3">Ürün</th>
              <th className="py-2 pr-3 text-right">Şikayet</th>
              <th className="py-2 pr-3 text-right">Garanti</th>
              <th className="py-2 pr-3 text-right">Memnuniyet</th>
              <th className="py-2 pr-3">Ana sorun</th>
              <th className="py-2 pr-3">Üretim ilişkisi</th>
              <th className="py-2">Aksiyon</th>
            </tr>
          </thead>
          <tbody>
            {urunler.map((u) => (
              <tr key={u.urun} className="border-b border-border last:border-0">
                <td className="py-3 pr-3 font-semibold">{u.urun}</td>
                <td className={cn('py-3 pr-3 text-right tabular-nums font-semibold', toneClass[u.sikayetTone])}>
                  {u.sikayet}
                </td>
                <td className="py-3 pr-3 text-right tabular-nums text-muted-foreground">{u.garanti}</td>
                <td className="py-3 pr-3 text-right tabular-nums">{u.memnuniyet}</td>
                <td className="py-3 pr-3">
                  <span
                    className={cn(
                      'inline-flex items-center px-2 py-0.5 rounded border text-[10px] font-mono uppercase tracking-wider',
                      pillTone[u.sorunTone]
                    )}
                  >
                    {u.sorun}
                  </span>
                </td>
                <td className="py-3 pr-3 text-muted-foreground">{u.uretim}</td>
                <td className="py-3">
                  {u.aksiyon !== '—' ? (
                    <button className="inline-flex items-center px-2.5 py-1 rounded border border-border bg-background/50 text-[10px] font-mono uppercase tracking-wider hover:bg-muted/40 transition-colors">
                      {u.aksiyon}
                    </button>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <div className="rounded-xl border border-success/30 bg-success/5 p-4 flex items-start gap-3">
        <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
        <div className="text-sm text-foreground/90">
          <strong className="text-success">İyileşme</strong> — Sevkiyat zamanlama puanı son 30 günde 3.9 → 4.4; yeni rota planlaması işe yarıyor. Trendyol puanı 14 günde 4.4 → 4.7.
        </div>
      </div>
    </div>
  );
}
