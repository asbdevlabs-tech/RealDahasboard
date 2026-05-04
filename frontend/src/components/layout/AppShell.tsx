import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Factory, LineChart, TrendingUp, ClipboardList, Tv, Users, Layers,
  Package, ShoppingCart, Recycle, Heart, Bell, LogOut,
  UserCog, ShieldCheck, FileSearch, Settings,
} from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { logout } from '@/api/endpoints/auth';
import { cn } from '@/lib/cn';

const navGruplari = [
  {
    grup: 'Strateji',
    items: [
      { no: '01', to: '/yonetici', label: 'Yönetici', icon: LineChart },
      { no: '02', to: '/forecast', label: 'Forecast & Talep', icon: TrendingUp },
    ],
  },
  {
    grup: 'Üretim',
    items: [
      { no: '03', to: '/planlamaci', label: 'Planlamacı', icon: ClipboardList, badge: 2 },
      { no: '04', to: '/saha-sefi', label: 'Saha Şefi', icon: Tv },
      { no: '05', to: '/operator', label: 'Operatör', icon: Users },
      { no: '06', to: '/bolum-detayi', label: 'Bölüm Detayı', icon: Layers },
    ],
  },
  {
    grup: 'Tedarik & Stok',
    items: [
      { no: '07', to: '/mrp', label: 'MRP & Stok', icon: Package, badge: 5 },
      { no: '08', to: '/satinalma', label: 'Satınalma', icon: ShoppingCart, badge: 3 },
    ],
  },
  {
    grup: 'Kalite & Müşteri',
    items: [
      { no: '09', to: '/fire', label: 'Fire Yönetimi', icon: Recycle },
      { no: '10', to: '/memnuniyet', label: 'Memnuniyet & SSH', icon: Heart },
    ],
  },
  {
    grup: 'Sistem',
    items: [
      { no: '11', to: '/kullanicilar', label: 'Kullanıcılar', icon: UserCog },
      { no: '12', to: '/yetkilendirme', label: 'Yetkilendirme', icon: ShieldCheck },
      { no: '13', to: '/audit', label: 'Audit Log', icon: FileSearch },
      { no: '14', to: '/ayarlar', label: 'Sistem Ayarları', icon: Settings },
    ],
  },
];

export default function AppShell() {
  const { user, refreshToken, clear } = useAuthStore();
  const navigate = useNavigate();

  async function handleLogout() {
    if (refreshToken) await logout(refreshToken).catch(() => {});
    clear();
    navigate('/login');
  }

  return (
    <div className="dark min-h-screen flex bg-background text-foreground">
      <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="px-5 py-4 border-b border-sidebar-border flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-md bg-primary grid place-items-center">
            <Factory className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">ProductionRealtime</div>
            <div className="text-[10px] text-sidebar-foreground/60 uppercase tracking-wider font-mono">Komuta Merkezi</div>
          </div>
        </div>

        <nav className="flex-1 py-3 px-2 space-y-4 overflow-y-auto">
          {navGruplari.map(({ grup, items }) => (
            <div key={grup}>
              <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-mono text-sidebar-foreground/50">
                {grup}
              </div>
              <div className="space-y-0.5">
                {items.map(({ no, to, label, icon: Icon, badge }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                          : 'text-sidebar-foreground hover:bg-sidebar-accent/20 hover:text-white'
                      )
                    }
                  >
                    <span className="font-mono text-[10px] tabular-nums opacity-60 w-5">{no}</span>
                    <Icon className="w-4 h-4" />
                    <span className="flex-1">{label}</span>
                    {badge != null && (
                      <span className="ml-auto inline-flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-destructive/80 text-destructive-foreground text-[10px] font-semibold px-1">
                        {badge}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-4 py-3 border-t border-sidebar-border text-xs text-sidebar-foreground/60 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Canlı bağlantı
          </div>
          <div className="font-mono text-[10px]">v.2026.05.03</div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-20">
          <div>
            <input
              type="text"
              placeholder="Sipariş, ürün, parti no ara…"
              className="w-80 px-3 py-1.5 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-md hover:bg-accent">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold flex items-center justify-center px-1">9+</span>
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground grid place-items-center text-xs font-semibold">
                {user?.fullName?.[0] ?? '?'}
              </div>
              <div className="text-sm leading-tight">
                <div className="font-medium">{user?.fullName}</div>
                <div className="text-xs text-muted-foreground">{user?.role}</div>
              </div>
            </div>
            <button onClick={handleLogout} className="p-2 rounded-md hover:bg-accent" title="Çıkış">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
