import { Pause, Check, AlertTriangle, Lightbulb, Trophy } from 'lucide-react';
import { cn } from '@/lib/cn';

const aktifStats = [
  { label: 'Adet', value: '45', alt: '/ 80' },
  { label: 'Geçen Süre', value: '42', alt: 'dk' },
  { label: 'Kalan Süre', value: '38', alt: 'dk', tone: 'warning' as const },
  { label: 'Anlık Verim', value: '97', alt: '%', tone: 'success' as const },
];

const malzeme = [
  { ad: 'MDF Lake panel 18mm · gri', kod: 'HAM-MDF-L18-GRI', miktar: '80 adet', durum: 'ok' as const },
  { ad: 'Minifix vida + somun', kod: 'SRF-MNF-5MM', miktar: '480 set', durum: 'ok' as const },
  { ad: 'Ahşap dowel 8×30mm', kod: 'SRF-DWL-830', miktar: '240 adet', durum: 'ok' as const },
  { ad: 'Tutkal D3 (sarf)', kod: 'SRF-TKL-D3', miktar: '~200ml', durum: 'warn' as const },
];

const kuyruk = [
  { no: 2, baslik: 'Milano gardırop · CNC delik panel', meta: 'IE-2099 · 60 adet · MDF Lake ceviz', sure: '90', etiket: 'SIRADAKİ', tone: 'warning' as const },
  { no: 3, baslik: 'Roma masa · CNC oyuk açma', meta: 'IE-2105-B · 40 adet · MDF beyaz', sure: '75', etiket: '11:30', tone: 'muted' as const },
  { no: 4, baslik: 'Tokyo sehpa · CNC kenar profil', meta: 'IE-2128 · 30 adet · sunta', sure: '45', etiket: '14:30', tone: 'muted' as const },
  { no: 5, baslik: 'Aurora yan panel · CNC delik', meta: 'IE-2087-02 · 80 adet · MDF', sure: '108', etiket: '15:30', tone: 'muted' as const },
];

const performans = [
  { label: 'Ort. Verim', value: '95', suff: '%', alt: 'L3 grubu ort. %92', tone: 'success' as const },
  { label: 'İşlenen Adet', value: '3.842', alt: '160 ad/gün ort.' },
  { label: 'Kalite Reddi', value: '0.8', suff: '%', alt: 'Hedef ≤ 2%', tone: 'success' as const },
  { label: 'Vardiya Verimi', value: '97', suff: '%', alt: 'Bugüne kadar', tone: 'warning' as const },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
};

const pillClass: Record<string, string> = {
  warning: 'bg-warning/15 text-warning border-warning/30',
  muted: 'bg-muted/40 text-muted-foreground border-border',
};

export default function Operator() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Senin <em className="not-italic text-primary">tezgâhın</em></h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sana atanmış işler, vardiya performansın ve sıradakiler. Tablet veya hat başı terminalde, tek parmakla kullanılır.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">OPERATÖR · L3 — CNC-A</div>
          <div>Vardiya 1 · 08:00–17:00</div>
          <div>Otomatik kayıt · canlı</div>
        </div>
      </header>

      {/* Operator greeting card */}
      <div className="bg-card border border-border rounded-xl p-6 grid grid-cols-[auto_1fr_auto] gap-6 items-center">
        <div className="w-[72px] h-[72px] rounded-full bg-primary/20 grid place-items-center text-2xl font-semibold text-primary">
          MY
        </div>
        <div>
          <div className="text-2xl font-medium tracking-tight">
            Günaydın <em className="not-italic text-primary">Mehmet</em>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 text-[11px] uppercase tracking-wider font-mono text-muted-foreground">
            <span className="px-2 py-0.5 rounded border border-primary/30 bg-primary/10 text-primary">
              CNC-A · L3
            </span>
            <span>5 iş atanmış · 1 aktif</span>
            <span>Vardiya 1 / 3</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-4xl font-medium leading-none">08:42</div>
          <div className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground mt-1">
            42 dk · %8
          </div>
        </div>
      </div>

      {/* Active job */}
      <div className="bg-card border-2 border-primary rounded-xl p-7 relative overflow-hidden">
        <span className="absolute top-3 right-4 text-[10px] uppercase tracking-[0.2em] font-mono text-primary border border-primary px-2.5 py-1 rounded bg-primary/10">
          ŞİMDİ
        </span>
        <div className="text-[10px] uppercase tracking-[0.15em] font-mono text-muted-foreground mb-2">
          AKTİF İŞ EMRİ · IE-2087-01
        </div>
        <div className="text-3xl font-medium tracking-tight leading-tight mb-4">
          Showroom MTO · CNC delik açma — yan panel
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-border mb-4">
          {aktifStats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <div className="text-[9px] uppercase tracking-wider font-mono text-muted-foreground">
                {s.label}
              </div>
              <div className={cn('text-2xl font-medium', s.tone && toneClass[s.tone])}>
                {s.value}
                <span className="text-sm text-muted-foreground ml-1">{s.alt}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="h-3 bg-background border border-border rounded overflow-hidden mb-2">
          <div className="h-full bg-gradient-to-r from-success to-primary" style={{ width: '56%' }} />
        </div>
        <div className="flex justify-between font-mono text-xs text-muted-foreground mb-4">
          <span>Başlangıç · 08:00</span>
          <span className="text-primary font-semibold">İlerleme · %56</span>
          <span>Bitmesi gereken · 09:20</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <button className="py-4 font-mono text-xs uppercase tracking-wider font-semibold border border-warning/40 text-warning rounded hover:bg-warning hover:text-background transition flex items-center justify-center gap-2">
            <Pause className="w-4 h-4" /> DURAKLAT
          </button>
          <button className="py-4 font-mono text-xs uppercase tracking-wider font-semibold bg-success text-background border border-success rounded hover:opacity-90 transition flex items-center justify-center gap-2">
            <Check className="w-4 h-4" /> BİTTİ
          </button>
          <button className="py-4 font-mono text-xs uppercase tracking-wider font-semibold border border-destructive/40 text-destructive rounded hover:bg-destructive hover:text-background transition flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4" /> SORUN BİLDİR
          </button>
        </div>
      </div>

      {/* Spec & Materials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Teknik <em className="not-italic text-primary">çizim</em></h3>
            <span className="text-xs text-muted-foreground">v.2026.04.18</span>
          </div>
          <div className="bg-background border border-border rounded p-6 grid place-items-center aspect-[1.4/1]">
            <svg viewBox="0 0 200 140" className="w-full max-w-[280px]">
              <rect x="20" y="20" width="160" height="100" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground" />
              {[40, 100, 160].map((cx) => (
                <g key={cx}>
                  <circle cx={cx} cy={35} r={3} fill="none" stroke="currentColor" strokeWidth={1.5} className="text-primary" />
                  <circle cx={cx} cy={105} r={3} fill="none" stroke="currentColor" strokeWidth={1.5} className="text-primary" />
                  <circle cx={cx} cy={70} r={2} fill="currentColor" className="text-primary" />
                </g>
              ))}
              <line x1={20} y1={135} x2={180} y2={135} stroke="currentColor" strokeWidth={0.5} className="text-muted-foreground" />
              <text x={100} y={138} fontSize={7} textAnchor="middle" fill="currentColor" className="text-muted-foreground font-mono">600 mm</text>
              <line x1={190} y1={20} x2={190} y2={120} stroke="currentColor" strokeWidth={0.5} className="text-muted-foreground" />
              <text x={195} y={73} fontSize={7} fill="currentColor" className="text-muted-foreground font-mono">2200 mm</text>
            </svg>
          </div>
          <div className="mt-3 font-mono text-[11px] text-muted-foreground space-y-1 leading-relaxed">
            <div>Panel: 600 × 2200 × 18 mm · MDF Lake</div>
            <div>Delik kombinasyonu: 6× minifix + 3× dowel</div>
            <div>Çap: minifix 5mm · dowel 8mm</div>
            <div>Kalite kontrol: %100 — son delik tolerans ±0.2mm</div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">Malzeme <em className="not-italic text-primary">listesi</em></h3>
            <span className="text-xs text-muted-foreground">Hat başında olmalı</span>
          </div>
          <div className="space-y-1.5">
            {malzeme.map((m) => (
              <div key={m.kod} className="grid grid-cols-[1fr_auto_auto] gap-3 items-center px-3 py-2 bg-background border border-border rounded">
                <div>
                  <div className="text-sm">{m.ad}</div>
                  <div className="text-[10px] font-mono text-muted-foreground mt-0.5">{m.kod}</div>
                </div>
                <div className="font-mono text-xs text-muted-foreground">{m.miktar}</div>
                <div className={cn('w-3 h-3 rounded-full', m.durum === 'ok' ? 'bg-success shadow-[0_0_6px] shadow-success' : 'bg-warning')} />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md bg-warning/5 border-l-[3px] border-warning px-3.5 py-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 text-warning font-mono uppercase tracking-wider text-[10px] mb-1">
              <Lightbulb className="w-3 h-3" /> Püf Noktası
            </div>
            Lake yüzeyde minifix delerken alttan ahşap takoz koy — kabarmayı önler. Geçen ay 3 ret bu nedenle.
          </div>
        </div>
      </div>

      {/* Queue */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Vardiyanın <em className="not-italic text-primary">geri kalanı</em></h3>
          <span className="text-xs text-muted-foreground">4 iş · 5sa 18dk</span>
        </div>
        <div className="space-y-2.5">
          {kuyruk.map((j) => (
            <div key={j.no} className="bg-background border border-border rounded grid grid-cols-[32px_1fr_auto_auto] gap-4 items-center px-5 py-4">
              <div className="text-xl italic text-muted-foreground">{j.no}</div>
              <div>
                <div className="text-sm font-medium">{j.baslik}</div>
                <div className="text-[11px] font-mono text-muted-foreground mt-0.5">{j.meta}</div>
              </div>
              <div className="font-mono text-sm text-right">
                {j.sure}
                <small className="block text-[10px] text-muted-foreground mt-0.5">dakika</small>
              </div>
              <span className={cn('text-[10px] uppercase tracking-wider font-mono px-2 py-1 rounded border', pillClass[j.tone])}>
                {j.etiket}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">Şahsi <em className="not-italic text-primary">performans</em> · son 4 hafta</h3>
          <span className="text-xs text-muted-foreground">Mehmet Y. · L3</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded overflow-hidden">
          {performans.map((p) => (
            <div key={p.label} className="bg-card p-5">
              <div className="text-[9px] uppercase tracking-wider font-mono text-muted-foreground mb-2">
                {p.label}
              </div>
              <div className={cn('text-3xl font-medium leading-none', p.tone && toneClass[p.tone])}>
                {p.value}
                {p.suff && <span className="text-base text-muted-foreground ml-0.5">{p.suff}</span>}
              </div>
              <div className="text-[11px] text-muted-foreground mt-1.5">{p.alt}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-md bg-success/10 border-l-[3px] border-success px-3.5 py-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 text-success font-mono uppercase tracking-wider text-[10px] mb-1">
            <Trophy className="w-3 h-3" /> Tebrikler
          </div>
          Bu ay <strong className="text-foreground">en yüksek 3 verim</strong> arasındasın. CNC-A'da setup süresini son 6 ayda ortalamadan <strong className="text-foreground">%18 daha hızlı</strong> tamamlıyorsun.
        </div>
      </div>
    </div>
  );
}
