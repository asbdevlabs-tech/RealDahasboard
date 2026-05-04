import { Sparkles, AlertTriangle, GraduationCap, Eye } from 'lucide-react';
import { cn } from '@/lib/cn';

type Tone = 'success' | 'warning' | 'destructive' | 'muted';

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  muted: 'text-muted-foreground',
};

const fillClass: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
};

const dotClass: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
  muted: 'bg-muted-foreground',
};

const tabs = [
  { ad: 'CNC', stat: 'OEE %86', tone: 'success' as Tone, aktif: true },
  { ad: 'Boya', stat: 'OEE %72', tone: 'warning' as Tone },
  { ad: 'Montaj', stat: 'OEE %91', tone: 'success' as Tone },
  { ad: 'Döşeme', stat: 'OEE %88', tone: 'success' as Tone },
  { ad: 'Paketleme', stat: 'OEE %94', tone: 'success' as Tone },
  { ad: 'Kalite Kontrol', stat: '%2.4 ret', tone: 'warning' as Tone },
];

const oee = [
  { label: 'OEE Toplam', val: 86, tone: 'success' as Tone, alt: 'Hedef ≥ 85%', delta: '↑ +2pt', deltaTone: 'success' as Tone, big: true },
  { label: 'Kullanılabilirlik', val: 94, tone: 'success' as Tone, alt: 'Setup + arıza · 28dk', delta: '↑ +1pt', deltaTone: 'success' as Tone },
  { label: 'Performans', val: 93, tone: 'warning' as Tone, alt: 'Standart cycle · 4.2dk', delta: '→ flat', deltaTone: 'warning' as Tone },
  { label: 'Kalite', val: 98, tone: 'success' as Tone, alt: 'Ret %2 · 22 adet', delta: '↑ +0.5', deltaTone: 'success' as Tone },
];

const oeeShifts = [
  { ad: 'Vardiya 1', alt: '08:00–17:00', val: 89, tone: 'success' as Tone, label: '89%' },
  { ad: 'Vardiya 2', alt: '17:00–01:00', val: 84, tone: 'warning' as Tone, label: '84%' },
  { ad: 'Vardiya 3', alt: '01:00–08:00', val: 76, tone: 'destructive' as Tone, label: '76%' },
];

const adetShifts = [
  { ad: 'Vardiya 1', val: 100, tone: 'success' as Tone, label: '412 adet' },
  { ad: 'Vardiya 2', val: 88, tone: 'warning' as Tone, label: '365 adet' },
  { ad: 'Vardiya 3', val: 70, tone: 'destructive' as Tone, label: '287 adet' },
];

const makineler = [
  { ad: 'CNC-A', model: 'HOMAG · BAZ-122', not: 'Bakım: 12 gün sonra', notTone: 'muted' as Tone, val: 94, tone: 'success' as Tone },
  { ad: 'CNC-B', model: 'BIESSE · ROVER-A', not: 'Bakım: 3 gün — yaklaşıyor', notTone: 'warning' as Tone, val: 78, tone: 'warning' as Tone },
  { ad: 'Edge Bander', model: 'HOLZHER · 1457', not: '⚠ Vibrasyon yüksek', notTone: 'destructive' as Tone, val: 62, tone: 'destructive' as Tone },
  { ad: 'Ebatlama', model: 'SCM · SIGMA-65', not: 'Bakım: 28 gün sonra', notTone: 'muted' as Tone, val: 97, tone: 'success' as Tone },
];

const sebepler = [
  { ad: 'Delik tolerans dışı (±0.3mm üstü)', w: 100, pct: '38%' },
  { ad: 'Kenarda kabarma / patlama', w: 65, pct: '25%' },
  { ad: 'Yanlış program — ölçü hatası', w: 42, pct: '16%' },
  { ad: 'Hammadde hatalı (delaminasyon)', w: 28, pct: '11%' },
  { ad: 'Yüzey çiziği', w: 18, pct: '7%' },
  { ad: 'Diğer', w: 8, pct: '3%' },
];

const operatorler = [
  { ini: 'MY', ad: 'Mehmet Y.', meta: 'L3 · CNC-A · 8 yıl', verim: 95, verimTone: 'success' as Tone, ret: '0.8%', retTone: undefined },
  { ini: 'SK', ad: 'Salih K.', meta: 'L3 · CNC-A · 6 yıl', verim: 93, verimTone: 'success' as Tone, ret: '1.1%', retTone: undefined },
  { ini: 'VK', ad: 'Veli K.', meta: 'L2 · CNC-B · 3 yıl', verim: 87, verimTone: 'warning' as Tone, ret: '2.4%', retTone: 'warning' as Tone },
  { ini: 'AD', ad: 'Ali D.', meta: 'L2 · CNC-B · 4 yıl', verim: 89, verimTone: undefined, ret: '1.6%', retTone: undefined },
  { ini: 'EF', ad: 'Erkan F.', meta: 'L1 · CNC-B · 18 ay', verim: 78, verimTone: 'destructive' as Tone, ret: '3.8%', retTone: 'destructive' as Tone },
  { ini: 'HÖ', ad: 'Hakan Ö.', meta: 'L1 · CNC-B · 8 ay', verim: 74, verimTone: 'destructive' as Tone, ret: '4.2%', retTone: 'destructive' as Tone },
];

const fire = [
  { label: 'Hammadde Fire %', val: '3.2', suff: '%', alt: 'Hedef ≤ 2.5%', tone: 'warning' as Tone },
  { label: 'Fire Maliyeti TL', val: '₺28', suff: 'K', alt: 'Geçen ay ₺22K', tone: 'destructive' as Tone },
  { label: 'Kalan Parça (geri kazanılabilir)', val: '₺8', suff: 'K', alt: "Küçük SKU'lara aktarılabilir", tone: 'success' as Tone },
  { label: 'Net Fire', val: '₺20', suff: 'K', alt: "Aylık üretimin %0.5'i", tone: undefined },
];

function Ring({ val, tone }: { val: number; tone: Tone }) {
  const c = 2 * Math.PI * 26;
  const offset = c - (val / 100) * c;
  const colorClass = tone === 'success' ? 'stroke-success' : tone === 'warning' ? 'stroke-warning' : 'stroke-destructive';
  return (
    <div className="relative w-[60px] h-[60px] grid place-items-center">
      <svg viewBox="0 0 60 60" className="absolute inset-0 -rotate-90">
        <circle cx={30} cy={30} r={26} fill="none" className="stroke-muted" strokeWidth={4} />
        <circle
          cx={30}
          cy={30}
          r={26}
          fill="none"
          className={colorClass}
          strokeWidth={4}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <span className={cn('font-mono text-sm font-semibold relative', toneClass[tone])}>{val}</span>
    </div>
  );
}

export default function BolumDetayi() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Bölüm <em className="not-italic text-primary">detayı</em></h1>
          <p className="text-sm text-muted-foreground mt-1">
            CNC, Boya, Montaj, Döşeme, Paketleme, Kalite Kontrol — bölüm bazlı OEE, vardiya kıyası, makine sağlığı, ret sebepleri ve operatör karşılaştırması.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">BÖLÜM · CNC</div>
          <div>Şef · Mustafa A.</div>
          <div>8 operatör · 2 makine</div>
        </div>
      </header>

      {/* Department tabs */}
      <div className="flex gap-px bg-border border border-border rounded-xl overflow-hidden">
        {tabs.map((t) => (
          <button
            key={t.ad}
            className={cn(
              'flex-1 px-3 py-3.5 text-center transition border-b-2',
              t.aktif ? 'bg-background border-primary' : 'bg-card border-transparent hover:bg-background',
            )}
          >
            <div className={cn('text-sm font-medium mb-1', t.aktif && 'text-primary')}>{t.ad}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center justify-center gap-1.5">
              <span className={cn('w-1.5 h-1.5 rounded-full', dotClass[t.tone])} />
              {t.stat}
            </div>
          </button>
        ))}
      </div>

      {/* OEE breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-xl overflow-hidden">
        {oee.map((o) => (
          <div key={o.label} className="bg-card p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
              {o.label}
            </div>
            <div className={cn('text-4xl font-medium leading-none tracking-tight', o.big ? 'text-primary' : toneClass[o.tone])}>
              {o.val}
              <span className="text-base text-muted-foreground ml-0.5">%</span>
            </div>
            <div className="h-1.5 bg-background border border-border rounded mt-4 overflow-hidden">
              <div className={cn('h-full', fillClass[o.tone])} style={{ width: `${o.val}%` }} />
            </div>
            <div className="flex justify-between text-[11px] text-muted-foreground mt-2">
              <span>{o.alt}</span>
              <strong className={cn('font-mono', toneClass[o.deltaTone])}>{o.delta}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Shift comparison */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Vardiya <em className="not-italic text-primary">karşılaştırma</em></h3>
            <span className="text-xs text-muted-foreground">Bu hafta</span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">OEE</div>
          <div className="space-y-2 mb-5">
            {oeeShifts.map((s) => (
              <div key={s.ad} className="grid grid-cols-[80px_1fr] gap-3 items-center">
                <div>
                  <div className="text-sm font-medium">{s.ad}</div>
                  <div className="font-mono text-[10px] text-muted-foreground">{s.alt}</div>
                </div>
                <div className="relative h-7 bg-background border border-border rounded overflow-hidden">
                  <div
                    className={cn('h-full flex items-center px-2.5 font-mono text-xs font-semibold border-r-2', {
                      'bg-success/40 text-foreground border-success': s.tone === 'success',
                      'bg-warning/40 text-foreground border-warning': s.tone === 'warning',
                      'bg-destructive/40 text-foreground border-destructive': s.tone === 'destructive',
                    })}
                    style={{ width: `${s.val}%` }}
                  >
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">Üretim Adet</div>
          <div className="space-y-2">
            {adetShifts.map((s) => (
              <div key={s.ad} className="grid grid-cols-[80px_1fr] gap-3 items-center">
                <div className="text-sm font-medium">{s.ad}</div>
                <div className="relative h-7 bg-background border border-border rounded overflow-hidden">
                  <div
                    className={cn('h-full flex items-center px-2.5 font-mono text-xs font-semibold border-r-2', {
                      'bg-success/40 text-foreground border-success': s.tone === 'success',
                      'bg-warning/40 text-foreground border-warning': s.tone === 'warning',
                      'bg-destructive/40 text-foreground border-destructive': s.tone === 'destructive',
                    })}
                    style={{ width: `${s.val}%` }}
                  >
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-md bg-warning/5 border-l-[3px] border-warning px-3.5 py-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-warning font-mono uppercase tracking-wider text-[10px] mb-1">
              <Eye className="w-3 h-3" /> Gözlem
            </div>
            Vardiya 3 verim düşüklüğü 6 haftadır sürüyor. Operatör eğitimi ve hat önceliği gözden geçirilmeli.
          </div>
        </div>

        {/* Machine health */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Makine <em className="not-italic text-primary">sağlığı</em></h3>
            <span className="text-xs text-muted-foreground">Predictive maintenance</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {makineler.map((m) => (
              <div key={m.ad} className="bg-background border border-border rounded grid grid-cols-[1fr_auto] gap-3 items-center px-4 py-3.5">
                <div>
                  <div className="text-sm font-medium">{m.ad}</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{m.model}</div>
                  <div className={cn('font-mono text-[10px] mt-1.5', toneClass[m.notTone])}>{m.not}</div>
                </div>
                <Ring val={m.val} tone={m.tone} />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md bg-destructive/10 border-l-[3px] border-destructive px-3.5 py-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-destructive font-mono uppercase tracking-wider text-[10px] mb-1">
              <AlertTriangle className="w-3 h-3" /> Predictive uyarı
            </div>
            Edge Bander sensörleri son 5 günde anormal vibrasyon ölçüyor. Geçen sefer benzer pattern <strong className="text-foreground">14 gün sonra</strong> rulman arızasına dönüştü.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Reject reasons */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Ret <em className="not-italic text-primary">sebepleri</em> · CNC</h3>
            <span className="text-xs text-muted-foreground">Son 30 gün · 142 adet</span>
          </div>
          <div className="space-y-0">
            {sebepler.map((s) => (
              <div key={s.ad} className="grid grid-cols-[1fr_auto] gap-3 items-center py-2.5 border-b border-border last:border-0">
                <div className="text-sm">{s.ad}</div>
                <div className="flex items-center gap-3 w-[220px]">
                  <div className="flex-1 h-1.5 bg-background border border-border rounded overflow-hidden">
                    <div className="h-full bg-destructive/70" style={{ width: `${s.w}%` }} />
                  </div>
                  <div className="font-mono text-[11px] text-muted-foreground min-w-[40px] text-right">{s.pct}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md bg-warning/5 border-l-[3px] border-warning px-3.5 py-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-warning font-mono uppercase tracking-wider text-[10px] mb-1">
              <Sparkles className="w-3 h-3" /> AI Kök-neden
            </div>
            Tolerans dışı vakaların %84'ü <strong className="text-foreground">CNC-B'de</strong> ve <strong className="text-foreground">vardiya 3</strong>'te. Makine kalibrasyonu ve operatör eğitimi öncelikli.
          </div>
        </div>

        {/* Operator comparison */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Operatör <em className="not-italic text-primary">karşılaştırma</em></h3>
            <span className="text-xs text-muted-foreground">CNC bölümü · son 4 hafta</span>
          </div>
          <div className="grid grid-cols-[32px_1fr_60px_1fr_60px] gap-3 pb-2.5 border-b border-border font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <div></div>
            <div>Operatör</div>
            <div className="text-right">Verim</div>
            <div></div>
            <div className="text-right">Ret</div>
          </div>
          {operatorler.map((o) => (
            <div key={o.ini} className="grid grid-cols-[32px_1fr_60px_1fr_60px] gap-3 py-2.5 border-b border-border last:border-0 items-center">
              <div className="w-7 h-7 rounded-full bg-background border border-border grid place-items-center text-[11px] font-semibold text-muted-foreground">
                {o.ini}
              </div>
              <div>
                <div className="text-sm font-medium">{o.ad}</div>
                <div className="font-mono text-[10px] text-muted-foreground mt-0.5">{o.meta}</div>
              </div>
              <div className={cn('font-mono text-xs text-right', o.verimTone && toneClass[o.verimTone])}>{o.verim}%</div>
              <div className="h-1.5 bg-background border border-border rounded overflow-hidden">
                <div
                  className={cn('h-full', o.verimTone === 'destructive' ? 'bg-destructive' : o.verimTone === 'warning' ? 'bg-warning' : 'bg-success')}
                  style={{ width: `${o.verim}%` }}
                />
              </div>
              <div className={cn('font-mono text-xs text-right', o.retTone && toneClass[o.retTone])}>{o.ret}</div>
            </div>
          ))}
          <div className="mt-4 rounded-md bg-success/10 border-l-[3px] border-success px-3.5 py-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-success font-mono uppercase tracking-wider text-[10px] mb-1">
              <GraduationCap className="w-3 h-3" /> Eğitim önerisi
            </div>
            Mehmet ve Salih'i CNC-B vardiyalarında <strong className="text-foreground">koç</strong> olarak görevlendir; L1 operatörlerin verimini <strong className="text-foreground">+%8</strong> artırması bekleniyor.
          </div>
        </div>
      </div>

      {/* Department waste & cost */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Bölüm <em className="not-italic text-primary">fire & maliyeti</em></h3>
          <span className="text-xs text-muted-foreground">Bu ay · CNC</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {fire.map((f) => (
            <div key={f.label} className="p-4 bg-background border border-border rounded-lg">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                {f.label}
              </div>
              <div className={cn('text-3xl font-medium leading-none', f.tone && toneClass[f.tone])}>
                {f.val}
                <span className="text-sm text-muted-foreground ml-0.5">{f.suff}</span>
              </div>
              <div className="text-[11px] text-muted-foreground mt-1.5">{f.alt}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
