import { TrendingUp, TrendingDown, AlertTriangle, AlertOctagon, Info, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

const kpiler = [
  { etiket: 'Vardiya Saati', deger: '08:42', alt: 'Vardiya 1 / 3', delta: '42dk · %8', tone: 'muted-foreground', dir: 'flat' },
  { etiket: 'Aktif İş Emri', deger: '23', alt: '5 risk altında', delta: '−', tone: 'muted-foreground', dir: 'flat' },
  { etiket: 'Hat Verimi', deger: '94%', alt: 'Hedef ≥ 90%', delta: '+2pt', tone: 'success', dir: 'up' },
  { etiket: 'Aktif Sorun', deger: '2', alt: 'Müdahale gerek!', delta: '+1', tone: 'destructive', dir: 'down' },
];

const toneClass: Record<string, string> = {
  success: 'text-success',
  warning: 'text-warning',
  destructive: 'text-destructive',
  'muted-foreground': 'text-muted-foreground',
};

type LineState = 'run' | 'warn' | 'stop' | 'idle';

const hatlar: {
  ad: string;
  durum: LineState;
  durumText: string;
  is: string;
  ilerleme: number;
  altSol: string;
  altSag: string;
  altSolTone?: 'destructive';
}[] = [
  { ad: 'Ebatlama', durum: 'run', durumText: 'ÇALIŞIYOR', is: 'Lina yemek · lot 3/4', ilerleme: 75, altSol: 'Sıradaki · Soho', altSag: '97%' },
  { ad: 'CNC-A', durum: 'run', durumText: 'ÇALIŞIYOR', is: 'Showroom · panel 45/80', ilerleme: 56, altSol: 'Sıradaki · Milano', altSag: '92%' },
  { ad: 'CNC-B', durum: 'warn', durumText: 'SETUP', is: '— hazırlık —', ilerleme: 70, altSol: 'Setup · 12 dk', altSag: '—' },
  { ad: 'Edge Bander · 1', durum: 'warn', durumText: 'YAVAŞ', is: 'Showroom · panel 18/80', ilerleme: 23, altSol: 'Sebep? — kontrol', altSag: '82%' },
  { ad: 'Boya Kabin · 1', durum: 'stop', durumText: 'BEKLEMEDE', is: 'Vega · kuruma', ilerleme: 12, altSol: '165 dk kuruma', altSag: '—' },
  { ad: 'Lake Hattı', durum: 'run', durumText: 'ÇALIŞIYOR', is: 'Milano · 1.kat', ilerleme: 100, altSol: 'Normal', altSag: '100%' },
  { ad: 'Döşeme', durum: 'run', durumText: 'ÇALIŞIYOR', is: 'Aurora · sünger 8/12', ilerleme: 67, altSol: 'Sıradaki · Vega', altSag: '96%' },
  { ad: 'Montaj · 1', durum: 'stop', durumText: 'KISMİ', is: 'Aurora · parça eksik', ilerleme: 35, altSol: '25 dk bekleme', altSag: '—', altSolTone: 'destructive' },
  { ad: 'Paketleme', durum: 'idle', durumText: 'BOŞ', is: '— bekliyor —', ilerleme: 0, altSol: 'İlk parça · 11:00', altSag: '—' },
];

const stateLeftBar: Record<LineState, string> = {
  run: 'before:bg-success',
  warn: 'before:bg-warning',
  stop: 'before:bg-destructive',
  idle: 'before:bg-muted-foreground',
};

const stateDot: Record<LineState, string> = {
  run: 'bg-success shadow-[0_0_8px_hsl(var(--success))] animate-pulse',
  warn: 'bg-warning shadow-[0_0_8px_hsl(var(--warning))]',
  stop: 'bg-destructive shadow-[0_0_8px_hsl(var(--destructive))] animate-pulse',
  idle: 'bg-muted-foreground',
};

const stateProgress: Record<LineState, string> = {
  run: 'bg-success',
  warn: 'bg-warning',
  stop: 'bg-destructive',
  idle: 'bg-muted-foreground',
};

const stateEff: Record<LineState, string> = {
  run: 'text-success',
  warn: 'text-warning',
  stop: 'text-destructive',
  idle: 'text-muted-foreground',
};

type QTone = 'ok' | 'warn' | 'bad';

const kuyruk: { sol: string; sag: string; doluluk: number; deger: string; tone: QTone; zoneStart: number; zoneWidth: number }[] = [
  { sol: 'Ebatlama', sag: 'CNC-A', doluluk: 80, deger: '45 / 20–40', tone: 'bad', zoneStart: 30, zoneWidth: 30 },
  { sol: 'CNC', sag: 'Edge Bander', doluluk: 38, deger: '12 / 10–25', tone: 'ok', zoneStart: 25, zoneWidth: 35 },
  { sol: 'Edge Bander', sag: 'Boya', doluluk: 0, deger: '0 / 5–15', tone: 'bad', zoneStart: 25, zoneWidth: 30 },
  { sol: 'Boya', sag: 'Montaj', doluluk: 40, deger: '8 / 5–15', tone: 'ok', zoneStart: 25, zoneWidth: 30 },
  { sol: 'Döşeme', sag: 'Montaj', doluluk: 35, deger: '6 / 4–12', tone: 'ok', zoneStart: 25, zoneWidth: 30 },
];

const qBar: Record<QTone, string> = {
  ok: 'bg-success',
  warn: 'bg-warning',
  bad: 'bg-destructive',
};

const qVal: Record<QTone, string> = {
  ok: 'text-success',
  warn: 'text-warning',
  bad: 'text-destructive',
};

const sorunlar: {
  sev: 'bad' | 'warn' | 'info';
  badge: string;
  baslik: string;
  aciklama: string;
  aksiyon: string;
}[] = [
  { sev: 'warn', badge: "12'", baslik: 'Edge Bander · 1 verimi düşük (%82)', aciklama: 'Showroom MTO bugün riski · Ali D. operatöründe', aksiyon: 'Operatöre git' },
  { sev: 'bad', badge: "25'", baslik: 'Montaj-1 yan panel bekliyor — hat durdu', aciklama: 'ACİL: Edge Bander hızlandır · Veli K. bekliyor', aksiyon: 'Eskalasyon' },
  { sev: 'warn', badge: "3'", baslik: 'Hammadde stok düştü · 1mm bant', aciklama: 'Edge Bander 45 dk içinde duracak', aksiyon: 'Depodan çek' },
  { sev: 'info', badge: 'i', baslik: '12:30 yemek molası · 30 dk', aciklama: 'Plana dahil — otomatik durdurma', aksiyon: 'OK' },
];

const sevIcon: Record<'bad' | 'warn' | 'info', { Ico: typeof AlertOctagon; tone: string; bg: string }> = {
  bad: { Ico: AlertOctagon, tone: 'text-destructive', bg: 'bg-destructive/10 border-destructive/30' },
  warn: { Ico: AlertTriangle, tone: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  info: { Ico: Info, tone: 'text-primary', bg: 'bg-primary/10 border-primary/30' },
};

export default function SahaSefi() {
  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Saha <em className="not-italic text-primary">tablosu</em>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            3 metre uzaktan okunabilir. Hat durumu, kuyruk-buffer, operatör yükleme ve aktif sorunlar. Hat kartlarına tıklayarak{' '}
            <em className="not-italic text-foreground">Bölüm Detayı</em>'na inebilirsin.
          </p>
        </div>
        <div className="text-right text-xs text-muted-foreground space-y-0.5">
          <div className="font-semibold text-foreground">VARDIYA 1 · gün 1/3</div>
          <div>08:00 → 17:00</div>
          <div>Sahip · Vardiya Şefi</div>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpiler.map((k) => (
          <div key={k.etiket} className="bg-card border border-border rounded-xl p-4">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-mono mb-2">
              {k.etiket}
            </div>
            <div className="text-3xl font-bold leading-none tabular-nums">{k.deger}</div>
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

      {/* Line cards */}
      <div className="bg-card border border-border rounded-xl p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="text-sm font-semibold">
            Hat <em className="not-italic text-primary">durumu</em>
          </h3>
          <span className="text-xs text-muted-foreground">9 hat · canlı · tıkla = detay</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {hatlar.map((h) => (
            <div
              key={h.ad}
              className={cn(
                'relative bg-background/50 border border-border rounded-lg p-4 cursor-pointer transition-all hover:-translate-y-0.5 hover:border-border/80 overflow-hidden',
                "before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1",
                stateLeftBar[h.durum]
              )}
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                {h.ad}
              </div>
              <div className="flex items-center gap-2 text-base font-semibold mb-3">
                <span className={cn('w-2 h-2 rounded-full flex-shrink-0', stateDot[h.durum])} />
                {h.durumText}
              </div>
              <div className="text-sm font-mono mb-2">{h.is}</div>
              <div className="h-1 bg-muted/40 border border-border rounded-sm overflow-hidden mb-2">
                <div
                  className={cn('h-full transition-all', stateProgress[h.durum])}
                  style={{ width: `${h.ilerleme}%` }}
                />
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span
                  className={cn(
                    h.altSolTone === 'destructive' ? 'text-destructive' : 'text-muted-foreground'
                  )}
                >
                  {h.altSol}
                </span>
                <strong className={cn('font-semibold', stateEff[h.durum])}>{h.altSag}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buffer + sorunlar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Kuyruk <em className="not-italic text-primary">&</em> buffer
            </h3>
            <span className="text-xs text-muted-foreground">Aktarma noktaları</span>
          </div>
          <div className="space-y-1">
            {kuyruk.map((q, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_auto_auto] gap-3 items-center py-2.5 border-b border-border last:border-0"
              >
                <div className="text-xs font-mono text-muted-foreground">
                  <strong className="text-foreground font-medium">{q.sol}</strong> → {q.sag}
                </div>
                <div className="relative w-32 h-2 bg-background border border-border overflow-hidden rounded-sm">
                  <div
                    className="absolute top-0 bottom-0 bg-primary/15 border-x border-primary/30"
                    style={{ left: `${q.zoneStart}%`, width: `${q.zoneWidth}%` }}
                  />
                  <div
                    className={cn('h-full transition-all', qBar[q.tone])}
                    style={{ width: `${q.doluluk}%` }}
                  />
                </div>
                <div className={cn('font-mono text-xs text-right min-w-[80px]', qVal[q.tone])}>
                  {q.deger}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-md bg-destructive/10 border-l-[3px] border-destructive px-3 py-2.5 text-xs text-muted-foreground">
            <span className="text-destructive font-semibold">⚠ Darboğaz</span> — Edge Bander tıkalı: arkasında kuyruk birikiyor (45), önündeki Boya aç kalıyor (0).
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-sm font-semibold">
              Sorun <em className="not-italic text-primary">&</em> eskalasyon
            </h3>
            <span className="text-xs text-muted-foreground">Müdahale listesi</span>
          </div>
          <div className="space-y-2">
            {sorunlar.map((s, i) => {
              const meta = sevIcon[s.sev];
              return (
                <div
                  key={i}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg border',
                    meta.bg
                  )}
                >
                  <div
                    className={cn(
                      'flex items-center justify-center w-10 h-10 rounded font-mono text-[10px] font-bold flex-shrink-0 border',
                      meta.tone,
                      'border-current/30 bg-card'
                    )}
                  >
                    {s.badge}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{s.baslik}</div>
                    <div className="text-xs text-muted-foreground">{s.aciklama}</div>
                  </div>
                  <button
                    className={cn(
                      'text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 rounded border border-border bg-card transition-colors flex-shrink-0',
                      meta.tone,
                      'hover:bg-muted'
                    )}
                  >
                    {s.aksiyon}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
