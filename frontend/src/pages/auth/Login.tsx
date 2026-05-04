import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Factory,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  CircleDot,
  LineChart,
  TrendingUp,
  ClipboardList,
  Tv,
  Users,
  Layers,
  Package,
  ShoppingCart,
  Recycle,
  Heart,
  UserCog,
  ShieldCheck,
  FileSearch,
  Settings,
} from 'lucide-react';
import { toast } from 'sonner';
import { login } from '@/api/endpoints/auth';
import { useAuthStore } from '@/store/auth';
import { cn } from '@/lib/cn';

const demoHesaplar = [
  { rol: 'Yönetici', email: 'admin@productrealtimedashboard.local', sifre: 'Admin123!' },
  { rol: 'Analist', email: 'analyst@productrealtimedashboard.local', sifre: 'Analyst123!' },
  { rol: 'İzleyici', email: 'viewer@productrealtimedashboard.local', sifre: 'Viewer123!' },
];

const TURKCE_GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const TURKCE_AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

// Dönen gezegen — outer halka 8, inner halka 6 (toplam 14 modül)
const outerOrbit = [
  { icon: LineChart, label: 'Yönetici' },
  { icon: TrendingUp, label: 'Forecast' },
  { icon: ClipboardList, label: 'Planlamacı' },
  { icon: Heart, label: 'Memnuniyet' },
  { icon: Recycle, label: 'Fire' },
  { icon: ShoppingCart, label: 'Satınalma' },
  { icon: UserCog, label: 'Kullanıcılar' },
  { icon: ShieldCheck, label: 'Yetkilendirme' },
];
const innerOrbit = [
  { icon: Tv, label: 'Saha Şefi' },
  { icon: Users, label: 'Operatör' },
  { icon: Layers, label: 'Bölüm' },
  { icon: Package, label: 'MRP' },
  { icon: FileSearch, label: 'Audit' },
  { icon: Settings, label: 'Ayarlar' },
];

export default function Login() {
  const navigate = useNavigate();
  const setSession = useAuthStore((s) => s.setSession);

  const [email, setEmail] = useState(demoHesaplar[0].email);
  const [sifre, setSifre] = useState(demoHesaplar[0].sifre);
  const [sifreGoster, setSifreGoster] = useState(false);
  const [hatirla, setHatirla] = useState(true);
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState<string | null>(null);
  const [apiDurumu, setApiDurumu] = useState<'bilinmiyor' | 'cevrimici' | 'cevrimdisi'>('bilinmiyor');
  const [simdi, setSimdi] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setSimdi(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('http://localhost:5000/health', { signal: ctrl.signal })
      .then((r) => setApiDurumu(r?.ok ? 'cevrimici' : 'cevrimdisi'))
      .catch(() => setApiDurumu('cevrimdisi'));
    return () => ctrl.abort();
  }, []);

  function demoSec(hesap: (typeof demoHesaplar)[number]) {
    setEmail(hesap.email);
    setSifre(hesap.sifre);
  }

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata(null);
    setYukleniyor(true);
    try {
      const res = await login({ email, password: sifre });
      setSession({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
        user: res.user,
      });
      toast.success(`Hoş geldin, ${res.user.fullName}`);
      navigate('/');
    } catch (err: any) {
      const msg =
        err.response?.data?.error?.message ?? err.message ?? 'Giriş başarısız. Lütfen tekrar deneyin.';
      setHata(msg);
      toast.error(msg);
    } finally {
      setYukleniyor(false);
    }
  }

  const saat = simdi.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const tarih = `${simdi.getDate()} ${TURKCE_AYLAR[simdi.getMonth()]} ${simdi.getFullYear()} · ${TURKCE_GUNLER[simdi.getDay()]}`;

  return (
    <div className="dark min-h-screen bg-background text-foreground antialiased">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ==== SOL: Marka + dönen gezegen (PRD + 10 modül) + saat/motto ==== */}
        <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden border-r border-border p-10 bg-[hsl(222_47%_4%)]">
          {/* arka plan parıltıları */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[120px]" />
          </div>

          {/* Marka */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary">
              <Factory className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight text-white">
                ProductionRealtimeDashboard
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Üretim Yönetimi · v.2026.05.03
              </div>
            </div>
          </div>

          {/* Gezegen */}
          <div className="relative z-10 mx-auto my-4 grid place-items-center">
            <Planet />
            <div className="mt-6 text-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Şu an · {saat}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{tarih}</div>
            </div>
          </div>

          {/* Alt: motto */}
          <div className="relative z-10 max-w-md">
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-white">
              Üretiminizi gerçek zamanlı yönetin.
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground mt-2">
              Hat performansından stok yenilemeye, fire takibinden müşteri memnuniyetine —
              tüm üretim verisi tek panelde, anlık.
            </p>
            <div className="flex items-center gap-2 pt-3 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              Sistem aktif · 7/24 izleme
            </div>
          </div>
        </aside>

        {/* ==== SAĞ: Form ==== */}
        <main className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-[420px]">
            {/* Mobil marka */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary">
                <Factory className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="text-sm font-semibold">ProductionRealtimeDashboard</div>
            </div>

            <header className="mb-8 space-y-1.5">
              <h2 className="text-2xl font-semibold tracking-tight">Hesabınıza giriş yapın</h2>
              <p className="text-sm text-muted-foreground">
                Kurumsal hesabınızla devam edin. Erişiminiz yoksa{' '}
                <a className="text-primary underline-offset-4 hover:underline" href="#">
                  yöneticinizle iletişime geçin
                </a>
                .
              </p>
            </header>

            <form onSubmit={gonder} className="space-y-5" noValidate>
              <div className="space-y-1.5">
                <label htmlFor="email" className="text-sm font-medium">E-posta</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="email"
                    type="email"
                    autoComplete="username"
                    autoFocus
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@sirket.com"
                    className="h-11 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="sifre" className="text-sm font-medium">Şifre</label>
                  <a href="#" className="text-xs font-medium text-primary underline-offset-4 hover:underline">
                    Şifremi unuttum
                  </a>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="sifre"
                    type={sifreGoster ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={sifre}
                    onChange={(e) => setSifre(e.target.value)}
                    placeholder="••••••••"
                    aria-invalid={!!hata}
                    aria-describedby={hata ? 'login-error' : undefined}
                    className={cn(
                      'h-11 w-full rounded-md border border-input bg-background pl-10 pr-10 text-sm placeholder:text-muted-foreground',
                      'focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring transition-colors',
                      hata && 'border-destructive focus:ring-destructive'
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setSifreGoster((v) => !v)}
                    aria-label={sifreGoster ? 'Şifreyi gizle' : 'Şifreyi göster'}
                    className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
                  >
                    {sifreGoster ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground select-none">
                <input
                  type="checkbox"
                  checked={hatirla}
                  onChange={(e) => setHatirla(e.target.checked)}
                  className="h-4 w-4 rounded border-input bg-background text-primary focus:ring-2 focus:ring-ring"
                />
                Bu cihazda oturumu açık tut
              </label>

              {hata && (
                <div id="login-error" role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {hata}
                </div>
              )}

              <button
                type="submit"
                disabled={yukleniyor}
                className={cn(
                  'group inline-flex h-11 w-full items-center justify-center gap-2 rounded-md',
                  'bg-primary text-sm font-medium text-primary-foreground',
                  'transition-all hover:bg-primary/90',
                  'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background',
                  'disabled:cursor-not-allowed disabled:opacity-60'
                )}
              >
                {yukleniyor ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Giriş yapılıyor…
                  </>
                ) : (
                  <>
                    Giriş yap
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <div className="relative my-2 text-center">
                <span className="absolute inset-0 top-1/2 h-px bg-border" />
                <span className="relative inline-block bg-background px-3 text-xs uppercase tracking-wider text-muted-foreground">
                  veya demo hesap kullan
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {demoHesaplar.map((a) => (
                  <button
                    key={a.rol}
                    type="button"
                    onClick={() => demoSec(a)}
                    className={cn(
                      'rounded-md border border-border bg-card/50 px-2.5 py-2 text-xs',
                      'transition-colors hover:border-primary/40 hover:bg-card',
                      email === a.email && 'border-primary/60 bg-primary/10'
                    )}
                  >
                    <div className="font-medium text-foreground">{a.rol}</div>
                    <div className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                      {a.sifre}
                    </div>
                  </button>
                ))}
              </div>
            </form>

            <footer className="mt-10 flex items-center justify-between text-xs text-muted-foreground">
              <ApiDurumRozeti durum={apiDurumu} />
              <span className="space-x-3">
                <a href="#" className="hover:text-foreground">Şartlar</a>
                <a href="#" className="hover:text-foreground">Gizlilik</a>
                <a href="#" className="hover:text-foreground">Durum</a>
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

function Planet() {
  const size = 360;          // toplam alan
  const outerR = 160;        // outer halka yarıçapı
  const innerR = 96;         // inner halka yarıçapı
  const orbitOuter = 'spin 38s linear infinite';
  const orbitOuterRev = 'spin 38s linear infinite reverse';
  const orbitInner = 'spin 24s linear infinite reverse';
  const orbitInnerRev = 'spin 24s linear infinite';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Outer ring (dashed) */}
      <div
        className="absolute inset-0 rounded-full border border-dashed border-border/50"
        style={{ animation: orbitOuter }}
      >
        {outerOrbit.map((m, i) => {
          const angle = (i / outerOrbit.length) * 360;
          return (
            <div
              key={m.label}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg) translateY(-${outerR}px) translateX(-50%)` }}
            >
              <div style={{ animation: orbitOuterRev }}>
                <OrbitNode icon={m.icon} label={m.label} size={11} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner ring (dashed, ters yön) */}
      <div
        className="absolute rounded-full border border-dashed border-border/40"
        style={{
          inset: `${(size - innerR * 2) / 2}px`,
          animation: orbitInner,
        }}
      >
        {innerOrbit.map((m, i) => {
          const angle = (i / innerOrbit.length) * 360 + 45;
          return (
            <div
              key={m.label}
              className="absolute left-1/2 top-1/2"
              style={{ transform: `rotate(${angle}deg) translateY(-${innerR}px) translateX(-50%)` }}
            >
              <div style={{ animation: orbitInnerRev }}>
                <OrbitNode icon={m.icon} label={m.label} size={10} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Center orb — PRD */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/40 blur-2xl" />
          <div
            className="relative grid h-24 w-24 place-items-center rounded-full text-primary-foreground shadow-2xl shadow-primary/40"
            style={{
              background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(217 91% 50%) 100%)',
            }}
          >
            <div className="text-center leading-none">
              <div className="text-2xl font-bold tracking-tight">PRD</div>
              <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] opacity-80">v.2026</div>
            </div>
            {/* hareketli ışık halkası */}
            <div
              className="pointer-events-none absolute -inset-1 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0%, hsl(var(--primary) / 0.6) 25%, transparent 50%)',
                animation: 'spin 6s linear infinite',
                mask: 'radial-gradient(circle, transparent 60%, black 62%)',
                WebkitMask: 'radial-gradient(circle, transparent 60%, black 62%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function OrbitNode({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string; size?: number }) {
  return (
    <div className="flex flex-col items-center gap-1.5 -translate-x-1/2 cursor-default">
      <div className="grid h-11 w-11 place-items-center rounded-lg border border-border/60 bg-card/80 backdrop-blur transition-all hover:border-primary/60 hover:bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div className="rounded-full bg-card/90 backdrop-blur px-2.5 py-0.5 text-xs font-medium text-foreground whitespace-nowrap border border-border/40">
        {label}
      </div>
    </div>
  );
}

function ApiDurumRozeti({ durum }: { durum: 'bilinmiyor' | 'cevrimici' | 'cevrimdisi' }) {
  const stiller =
    durum === 'cevrimici' ? 'border-success/30 bg-success/10 text-success'
    : durum === 'cevrimdisi' ? 'border-destructive/30 bg-destructive/10 text-destructive'
    : 'border-border bg-card/40 text-muted-foreground';
  const etiket =
    durum === 'cevrimici' ? 'API bağlı'
    : durum === 'cevrimdisi' ? 'API çevrimdışı'
    : 'API kontrol ediliyor…';
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium', stiller)}>
      <CircleDot className="h-3 w-3" />
      {etiket}
    </span>
  );
}
