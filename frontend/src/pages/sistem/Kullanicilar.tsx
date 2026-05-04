import { useEffect, useMemo, useRef, useState } from 'react';
import {
  UserCog, UserPlus, Search, Mail, ShieldCheck, Circle, MoreVertical,
  Pencil, Trash2, KeyRound, Send, X, Check, Filter, Download, RotateCcw,
  Copy, Power, Unlock, ShieldOff, LogOut, AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/cn';
import { useUsersStore, type Durum, type Rol, type Kullanici } from '@/store/users';

const DURUM_STILI: Record<Durum, { renk: string; etiket: string }> = {
  aktif: { renk: 'bg-success/15 text-success border-success/30', etiket: 'Aktif' },
  pasif: { renk: 'bg-muted/30 text-muted-foreground border-border', etiket: 'Pasif' },
  davetli: { renk: 'bg-primary/15 text-primary border-primary/30', etiket: 'Davetli' },
  kilitli: { renk: 'bg-destructive/15 text-destructive border-destructive/30', etiket: 'Kilitli' },
};

const ROL_RENGI: Record<Rol, string> = {
  Admin: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  Yönetici: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  Analist: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
  Operatör: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  İzleyici: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
};

const SAYFA_BOYUTLARI = [10, 25, 50, 100] as const;
type SayfaBoyutu = (typeof SAYFA_BOYUTLARI)[number];

function avatarBaslik(ad: string) {
  return ad.split(' ').filter(Boolean).map((s) => s[0]).slice(0, 2).join('').toUpperCase();
}

function bugun() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

type DrawerModu =
  | { tip: 'kapali' }
  | { tip: 'yeni' }
  | { tip: 'duzenle'; kullanici: Kullanici };

type OnayModali =
  | null
  | { tip: 'sil'; kullanici: Kullanici }
  | { tip: 'sifre'; kullanici: Kullanici }
  | { tip: '2faSifirla'; kullanici: Kullanici }
  | { tip: 'oturumKapat'; kullanici: Kullanici };

export default function Kullanicilar() {
  const kullanicilar = useUsersStore((s) => s.kullanicilar);
  const eklemeAction = useUsersStore((s) => s.ekle);
  const guncelleAction = useUsersStore((s) => s.guncelle);
  const silAction = useUsersStore((s) => s.sil);
  const [arama, setArama] = useState('');
  const [rolFiltresi, setRolFiltresi] = useState<Rol | 'hepsi'>('hepsi');
  const [durumFiltresi, setDurumFiltresi] = useState<Durum | 'hepsi'>('hepsi');
  const [drawer, setDrawer] = useState<DrawerModu>({ tip: 'kapali' });
  const [seciliId, setSeciliId] = useState<string | null>(null);
  const [menuAcikId, setMenuAcikId] = useState<string | null>(null);
  const [onay, setOnay] = useState<OnayModali>(null);
  const [sayfa, setSayfa] = useState(1);
  const [sayfaBoyutu, setSayfaBoyutu] = useState<SayfaBoyutu>(10);

  const filtreli = useMemo(() => {
    return kullanicilar.filter((k) => {
      if (rolFiltresi !== 'hepsi' && k.rol !== rolFiltresi) return false;
      if (durumFiltresi !== 'hepsi' && k.durum !== durumFiltresi) return false;
      if (arama) {
        const q = arama.toLowerCase();
        return k.adSoyad.toLowerCase().includes(q) || k.email.toLowerCase().includes(q) || k.departman.toLowerCase().includes(q);
      }
      return true;
    });
  }, [kullanicilar, arama, rolFiltresi, durumFiltresi]);

  const toplamSayfa = Math.max(1, Math.ceil(filtreli.length / sayfaBoyutu));
  const aktifSayfa = Math.min(sayfa, toplamSayfa);
  const sayfalanmis = useMemo(
    () => filtreli.slice((aktifSayfa - 1) * sayfaBoyutu, aktifSayfa * sayfaBoyutu),
    [filtreli, aktifSayfa, sayfaBoyutu]
  );

  useEffect(() => { setSayfa(1); }, [arama, rolFiltresi, durumFiltresi, sayfaBoyutu]);

  const sayilar = useMemo(() => ({
    toplam: kullanicilar.length,
    aktif: kullanicilar.filter((k) => k.durum === 'aktif').length,
    davetli: kullanicilar.filter((k) => k.durum === 'davetli').length,
    kilitli: kullanicilar.filter((k) => k.durum === 'kilitli').length,
    iki_faktor: kullanicilar.filter((k) => k.iki_faktor).length,
  }), [kullanicilar]);

  function csvIndir() {
    const basliklar = ['ID', 'Ad Soyad', 'E-posta', 'Rol', 'Departman', 'Durum', 'Son Giris', 'Olusturma', '2FA'];
    const kacir = (s: string) => `"${String(s).replace(/"/g, '""')}"`;
    const satirlar = filtreli.map((k) =>
      [k.id, k.adSoyad, k.email, k.rol, k.departman, DURUM_STILI[k.durum].etiket, k.sonGiris, k.olusturma, k.iki_faktor ? 'Acik' : 'Kapali']
        .map(kacir).join(',')
    );
    const csv = '﻿' + basliklar.map(kacir).join(',') + '\n' + satirlar.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kullanicilar-${bugun()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`${filtreli.length} kullanıcı CSV olarak indirildi`);
  }

  function eposta_kopyala(email: string) {
    navigator.clipboard.writeText(email).then(
      () => toast.success('E-posta kopyalandı', { description: email }),
      () => toast.error('Kopyalama başarısız')
    );
  }

  function durumDegistir(id: string) {
    const k = kullanicilar.find((x) => x.id === id);
    if (!k) return;
    const yeni: Durum = k.durum === 'aktif' ? 'pasif' : 'aktif';
    guncelleAction(id, { durum: yeni });
    toast.success(`${k.adSoyad} ${yeni === 'aktif' ? 'aktifleştirildi' : 'pasifleştirildi'}`);
  }

  function kilidiAc(id: string) {
    const k = kullanicilar.find((x) => x.id === id);
    if (!k) return;
    guncelleAction(id, { durum: 'aktif' });
    toast.success(`${k.adSoyad} hesabı kilidi açıldı`);
  }

  function davetGonder(k: Kullanici) {
    if (k.durum === 'davetli') {
      toast.success(`${k.email} adresine davet yeniden gönderildi`);
    } else {
      toast.message(`${k.adSoyad} zaten ${DURUM_STILI[k.durum].etiket.toLowerCase()}`, {
        description: 'Davet gönderilmesine gerek yok.',
      });
    }
  }

  function kullaniciSil(id: string) {
    const k = kullanicilar.find((x) => x.id === id);
    if (!k) return;
    if (k.rol === 'Admin' && kullanicilar.filter((x) => x.rol === 'Admin').length === 1) {
      toast.error('Son admin silinemez', { description: 'Önce başka bir kullanıcıya Admin rolü verin.' });
      return;
    }
    silAction(id);
    toast.success(`${k.adSoyad} silindi`, { description: 'Bu işlem audit log\'a kaydedildi.' });
  }

  function sifreSifirla(k: Kullanici) {
    toast.success(`Şifre sıfırlama bağlantısı gönderildi`, {
      description: `${k.email} — bağlantı 60 dk geçerli`,
    });
  }

  function ikiFaktorSifirla(k: Kullanici) {
    guncelleAction(k.id, { iki_faktor: false });
    toast.success(`${k.adSoyad} için 2FA sıfırlandı`, {
      description: 'Sonraki girişte yeniden kurulum istenecek.',
    });
  }

  function tumOturumlariKapat(k: Kullanici) {
    toast.success(`${k.adSoyad} tüm cihazlardan çıkış yaptırıldı`);
  }

  function kaydetVeyaEkle(yeni: Omit<Kullanici, 'id' | 'sonGiris' | 'olusturma'>, mevcutId?: string) {
    if (mevcutId) {
      guncelleAction(mevcutId, yeni);
      toast.success('Kullanıcı güncellendi', { description: yeni.email });
    } else {
      const id = `u-${Date.now().toString(36)}`;
      const yeniK: Kullanici = { ...yeni, id, sonGiris: '—', olusturma: bugun(), durum: 'davetli' };
      eklemeAction(yeniK);
      toast.success('Davet gönderildi', { description: yeni.email });
    }
    setDrawer({ tip: 'kapali' });
  }

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <UserCog className="w-6 h-6 text-primary" /> Kullanıcılar
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sistem kullanıcıları — kayıt, davet, rol/durum yönetimi ve oturum geçmişi.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={csvIndir} className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent">
            <Download className="w-4 h-4" /> CSV
          </button>
          <button
            onClick={() => setDrawer({ tip: 'yeni' })}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
          >
            <UserPlus className="w-4 h-4" /> Yeni Kullanıcı
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <KpiKarti etiket="Toplam" deger={sayilar.toplam} />
        <KpiKarti etiket="Aktif" deger={sayilar.aktif} ton="success" />
        <KpiKarti etiket="Davetli" deger={sayilar.davetli} ton="primary" />
        <KpiKarti etiket="Kilitli" deger={sayilar.kilitli} ton="destructive" />
        <KpiKarti etiket="2FA Aktif" deger={sayilar.iki_faktor} ton="success" />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center gap-2 p-3 border-b border-border flex-wrap">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={arama}
              onChange={(e) => setArama(e.target.value)}
              placeholder="İsim, e-posta veya departman ara…"
              className="w-full h-9 pl-9 pr-3 rounded-md bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <SelectFiltre
            ikon={<ShieldCheck className="w-4 h-4" />}
            deger={rolFiltresi}
            onChange={(v) => setRolFiltresi(v as any)}
            secenekler={[
              { v: 'hepsi', l: 'Tüm roller' },
              { v: 'Admin', l: 'Admin' },
              { v: 'Yönetici', l: 'Yönetici' },
              { v: 'Analist', l: 'Analist' },
              { v: 'Operatör', l: 'Operatör' },
              { v: 'İzleyici', l: 'İzleyici' },
            ]}
          />
          <SelectFiltre
            ikon={<Filter className="w-4 h-4" />}
            deger={durumFiltresi}
            onChange={(v) => setDurumFiltresi(v as any)}
            secenekler={[
              { v: 'hepsi', l: 'Tüm durumlar' },
              { v: 'aktif', l: 'Aktif' },
              { v: 'pasif', l: 'Pasif' },
              { v: 'davetli', l: 'Davetli' },
              { v: 'kilitli', l: 'Kilitli' },
            ]}
          />
          <button
            onClick={() => { setArama(''); setRolFiltresi('hepsi'); setDurumFiltresi('hepsi'); toast.message('Filtreler sıfırlandı'); }}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md text-sm text-muted-foreground hover:bg-accent"
          >
            <RotateCcw className="w-4 h-4" /> Sıfırla
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                <th className="px-4 py-3 font-medium">Kullanıcı</th>
                <th className="px-4 py-3 font-medium">Rol</th>
                <th className="px-4 py-3 font-medium">Departman</th>
                <th className="px-4 py-3 font-medium">Durum</th>
                <th className="px-4 py-3 font-medium">2FA</th>
                <th className="px-4 py-3 font-medium">Son Giriş</th>
                <th className="px-4 py-3 font-medium text-right">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {sayfalanmis.map((k) => (
                <tr
                  key={k.id}
                  onClick={() => setSeciliId(k.id === seciliId ? null : k.id)}
                  className={cn(
                    'border-b border-border last:border-0 hover:bg-accent/30 transition-colors cursor-pointer',
                    seciliId === k.id && 'bg-accent/40'
                  )}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/15 text-primary grid place-items-center text-xs font-semibold">
                        {avatarBaslik(k.adSoyad)}
                      </div>
                      <div className="leading-tight">
                        <div className="font-medium">{k.adSoyad}</div>
                        <div className="text-xs text-muted-foreground font-mono">{k.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border', ROL_RENGI[k.rol])}>
                      {k.rol}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{k.departman}</td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border', DURUM_STILI[k.durum].renk)}>
                      <Circle className="w-2 h-2 fill-current" /> {DURUM_STILI[k.durum].etiket}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {k.iki_faktor ? (
                      <span className="inline-flex items-center gap-1 text-xs text-success"><Check className="w-3.5 h-3.5" /> Açık</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><X className="w-3.5 h-3.5" /> Kapalı</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">{k.sonGiris}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <IkonBtn title="Düzenle" onClick={() => setDrawer({ tip: 'duzenle', kullanici: k })}>
                        <Pencil className="w-4 h-4" />
                      </IkonBtn>
                      <IkonBtn title="Şifre sıfırla" onClick={() => setOnay({ tip: 'sifre', kullanici: k })}>
                        <KeyRound className="w-4 h-4" />
                      </IkonBtn>
                      <IkonBtn title="Davet gönder" onClick={() => davetGonder(k)}>
                        <Send className="w-4 h-4" />
                      </IkonBtn>
                      <IkonBtn title="Sil" tehlikeli onClick={() => setOnay({ tip: 'sil', kullanici: k })}>
                        <Trash2 className="w-4 h-4" />
                      </IkonBtn>
                      <DahaFazlaMenu
                        acik={menuAcikId === k.id}
                        onAc={() => setMenuAcikId(menuAcikId === k.id ? null : k.id)}
                        onKapat={() => setMenuAcikId(null)}
                        kullanici={k}
                        onDurumDegistir={() => durumDegistir(k.id)}
                        onKilidiAc={() => kilidiAc(k.id)}
                        onEpostaKopyala={() => eposta_kopyala(k.email)}
                        on2faSifirla={() => setOnay({ tip: '2faSifirla', kullanici: k })}
                        onOturumKapat={() => setOnay({ tip: 'oturumKapat', kullanici: k })}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {sayfalanmis.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    Eşleşen kullanıcı bulunamadı.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 p-3 border-t border-border text-xs text-muted-foreground flex-wrap">
          <div className="flex items-center gap-3">
            <span>{filtreli.length} kullanıcı görüntüleniyor · toplam {kullanicilar.length}</span>
            <div className="flex items-center gap-1.5">
              <span>Sayfa boyutu:</span>
              <select
                value={sayfaBoyutu}
                onChange={(e) => setSayfaBoyutu(Number(e.target.value) as SayfaBoyutu)}
                className="h-7 rounded-md bg-background border border-input px-2 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {SAYFA_BOYUTLARI.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSayfa((s) => Math.max(1, s - 1))}
              disabled={aktifSayfa === 1}
              className="px-2 py-1 rounded-md hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Önceki
            </button>
            <span className="font-mono">{aktifSayfa} / {toplamSayfa}</span>
            <button
              onClick={() => setSayfa((s) => Math.min(toplamSayfa, s + 1))}
              disabled={aktifSayfa === toplamSayfa}
              className="px-2 py-1 rounded-md hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Sonraki
            </button>
          </div>
        </div>
      </div>

      {drawer.tip !== 'kapali' && (
        <KullaniciDrawer
          modu={drawer}
          onKapat={() => setDrawer({ tip: 'kapali' })}
          onKaydet={kaydetVeyaEkle}
        />
      )}

      {onay && (
        <OnayDialogu
          onay={onay}
          onIptal={() => setOnay(null)}
          onOnayla={() => {
            if (onay.tip === 'sil') kullaniciSil(onay.kullanici.id);
            if (onay.tip === 'sifre') sifreSifirla(onay.kullanici);
            if (onay.tip === '2faSifirla') ikiFaktorSifirla(onay.kullanici);
            if (onay.tip === 'oturumKapat') tumOturumlariKapat(onay.kullanici);
            setOnay(null);
          }}
        />
      )}
    </div>
  );
}

function KpiKarti({ etiket, deger, ton }: { etiket: string; deger: number; ton?: 'success' | 'destructive' | 'primary' }) {
  const tonClass = ton === 'success' ? 'text-success' : ton === 'destructive' ? 'text-destructive' : ton === 'primary' ? 'text-primary' : 'text-foreground';
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono">{etiket}</div>
      <div className={cn('text-2xl font-semibold mt-1 tabular-nums', tonClass)}>{deger}</div>
    </div>
  );
}

function SelectFiltre({ ikon, deger, onChange, secenekler }: {
  ikon: React.ReactNode; deger: string; onChange: (v: string) => void;
  secenekler: { v: string; l: string }[];
}) {
  return (
    <div className="relative">
      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">{ikon}</span>
      <select
        value={deger}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 pl-8 pr-7 rounded-md bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
      >
        {secenekler.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
      </select>
    </div>
  );
}

function IkonBtn({ children, title, tehlikeli, onClick }: { children: React.ReactNode; title: string; tehlikeli?: boolean; onClick?: () => void }) {
  return (
    <button
      title={title}
      onClick={(e) => { e.stopPropagation(); onClick?.(); }}
      className={cn(
        'p-1.5 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors',
        tehlikeli && 'hover:bg-destructive/15 hover:text-destructive'
      )}
    >
      {children}
    </button>
  );
}

function DahaFazlaMenu({
  acik, onAc, onKapat, kullanici,
  onDurumDegistir, onKilidiAc, onEpostaKopyala, on2faSifirla, onOturumKapat,
}: {
  acik: boolean; onAc: () => void; onKapat: () => void; kullanici: Kullanici;
  onDurumDegistir: () => void; onKilidiAc: () => void; onEpostaKopyala: () => void;
  on2faSifirla: () => void; onOturumKapat: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!acik) return;
    function tikla(e: MouseEvent) { if (ref.current && !ref.current.contains(e.target as Node)) onKapat(); }
    document.addEventListener('mousedown', tikla);
    return () => document.removeEventListener('mousedown', tikla);
  }, [acik, onKapat]);

  return (
    <div ref={ref} className="relative">
      <IkonBtn title="Daha fazla" onClick={onAc}><MoreVertical className="w-4 h-4" /></IkonBtn>
      {acik && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 top-full mt-1 z-30 w-56 rounded-md border border-border bg-card shadow-xl shadow-black/40 py-1 text-sm"
        >
          <MenuOgesi onClick={() => { onEpostaKopyala(); onKapat(); }} ikon={<Copy className="w-3.5 h-3.5" />}>
            E-postayı kopyala
          </MenuOgesi>
          <MenuOgesi onClick={() => { onDurumDegistir(); onKapat(); }} ikon={<Power className="w-3.5 h-3.5" />}>
            {kullanici.durum === 'aktif' ? 'Pasifleştir' : 'Aktifleştir'}
          </MenuOgesi>
          {kullanici.durum === 'kilitli' && (
            <MenuOgesi onClick={() => { onKilidiAc(); onKapat(); }} ikon={<Unlock className="w-3.5 h-3.5" />}>
              Kilidi aç
            </MenuOgesi>
          )}
          {kullanici.iki_faktor && (
            <MenuOgesi onClick={() => { on2faSifirla(); onKapat(); }} ikon={<ShieldOff className="w-3.5 h-3.5" />}>
              2FA'yı sıfırla
            </MenuOgesi>
          )}
          <div className="my-1 border-t border-border" />
          <MenuOgesi onClick={() => { onOturumKapat(); onKapat(); }} ikon={<LogOut className="w-3.5 h-3.5" />} tehlikeli>
            Tüm oturumları kapat
          </MenuOgesi>
        </div>
      )}
    </div>
  );
}

function MenuOgesi({ children, ikon, onClick, tehlikeli }: { children: React.ReactNode; ikon: React.ReactNode; onClick: () => void; tehlikeli?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-2.5 px-3 py-1.5 hover:bg-accent text-left transition-colors',
        tehlikeli ? 'text-destructive hover:bg-destructive/10' : 'text-foreground'
      )}
    >
      <span className="text-muted-foreground">{ikon}</span>
      {children}
    </button>
  );
}

function OnayDialogu({ onay, onIptal, onOnayla }: { onay: NonNullable<OnayModali>; onIptal: () => void; onOnayla: () => void }) {
  const yapilandirma = {
    sil: { baslik: 'Kullanıcıyı sil', mesaj: 'Bu kullanıcı kalıcı olarak silinecek. Audit log\'a kaydedilir.', buton: 'Sil', tehlikeli: true, ikon: <Trash2 className="w-5 h-5" /> },
    sifre: { baslik: 'Şifre sıfırlama bağlantısı gönder', mesaj: 'Kullanıcının e-postasına şifre sıfırlama bağlantısı gönderilecek (60 dk geçerli).', buton: 'Gönder', tehlikeli: false, ikon: <KeyRound className="w-5 h-5" /> },
    '2faSifirla': { baslik: '2FA\'yı sıfırla', mesaj: 'Kullanıcının iki faktörlü kimlik doğrulaması kapatılacak; sonraki girişte yeniden kurulum istenecek.', buton: 'Sıfırla', tehlikeli: true, ikon: <ShieldOff className="w-5 h-5" /> },
    oturumKapat: { baslik: 'Tüm oturumları kapat', mesaj: 'Kullanıcı tüm cihazlardan çıkış yaptırılacak ve yeniden giriş yapması istenecek.', buton: 'Çıkış Yaptır', tehlikeli: true, ikon: <LogOut className="w-5 h-5" /> },
  }[onay.tip];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onIptal} />
      <div className="relative w-full max-w-md rounded-xl border border-border bg-card shadow-2xl overflow-hidden">
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className={cn(
              'shrink-0 w-10 h-10 rounded-full grid place-items-center',
              yapilandirma.tehlikeli ? 'bg-destructive/15 text-destructive' : 'bg-primary/15 text-primary'
            )}>
              {yapilandirma.tehlikeli ? <AlertTriangle className="w-5 h-5" /> : yapilandirma.ikon}
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold">{yapilandirma.baslik}</h3>
              <p className="text-sm text-muted-foreground mt-1">{yapilandirma.mesaj}</p>
              <div className="mt-3 rounded-md border border-border bg-background/40 p-2.5 text-sm">
                <div className="font-medium">{onay.kullanici.adSoyad}</div>
                <div className="text-xs text-muted-foreground font-mono">{onay.kullanici.email}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-5 py-3 bg-background/40 border-t border-border flex items-center justify-end gap-2">
          <button onClick={onIptal} className="h-9 px-4 rounded-md border border-input bg-background text-sm hover:bg-accent">Vazgeç</button>
          <button
            onClick={onOnayla}
            className={cn(
              'h-9 px-4 rounded-md text-sm font-medium',
              yapilandirma.tehlikeli
                ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                : 'bg-primary text-primary-foreground hover:bg-primary/90'
            )}
          >
            {yapilandirma.buton}
          </button>
        </div>
      </div>
    </div>
  );
}

function KullaniciDrawer({
  modu, onKapat, onKaydet,
}: {
  modu: Exclude<DrawerModu, { tip: 'kapali' }>;
  onKapat: () => void;
  onKaydet: (k: Omit<Kullanici, 'id' | 'sonGiris' | 'olusturma'>, mevcutId?: string) => void;
}) {
  const duzenleme = modu.tip === 'duzenle' ? modu.kullanici : null;
  const [adSoyad, setAdSoyad] = useState(duzenleme?.adSoyad ?? '');
  const [email, setEmail] = useState(duzenleme?.email ?? '');
  const [departman, setDepartman] = useState(duzenleme?.departman ?? '');
  const [rol, setRol] = useState<Rol>(duzenleme?.rol ?? 'İzleyici');
  const [iki_faktor, setIki_faktor] = useState<boolean>(duzenleme?.iki_faktor ?? true);
  const [durum, setDurum] = useState<Durum>(duzenleme?.durum ?? 'davetli');
  const [hata, setHata] = useState<string | null>(null);

  function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata(null);
    if (!adSoyad.trim()) return setHata('Ad soyad zorunlu.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setHata('Geçerli bir e-posta girin.');
    onKaydet({ adSoyad: adSoyad.trim(), email: email.trim(), departman: departman.trim() || '—', rol, iki_faktor, durum }, duzenleme?.id);
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onKapat} />
      <aside className="ml-auto w-full max-w-md h-full bg-card border-l border-border shadow-2xl relative flex flex-col">
        <header className="h-14 px-5 flex items-center justify-between border-b border-border">
          <div className="flex items-center gap-2">
            {duzenleme ? <Pencil className="w-4 h-4 text-primary" /> : <UserPlus className="w-4 h-4 text-primary" />}
            <span className="font-semibold">{duzenleme ? 'Kullanıcıyı Düzenle' : 'Yeni Kullanıcı Davet Et'}</span>
          </div>
          <button onClick={onKapat} className="p-1.5 rounded-md hover:bg-accent"><X className="w-4 h-4" /></button>
        </header>
        <form onSubmit={gonder} className="flex-1 flex flex-col">
          <div className="flex-1 p-5 space-y-5 overflow-y-auto">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Ad Soyad</label>
              <input
                value={adSoyad} onChange={(e) => setAdSoyad(e.target.value)}
                className="h-10 w-full rounded-md bg-background border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="ör. Ayşe Demir"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">E-posta</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  className="h-10 w-full rounded-md bg-background border border-input pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="ornek@sirket.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Departman</label>
                <input
                  value={departman} onChange={(e) => setDepartman(e.target.value)}
                  className="h-10 w-full rounded-md bg-background border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Üretim"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Rol</label>
                <select
                  value={rol} onChange={(e) => setRol(e.target.value as Rol)}
                  className="h-10 w-full rounded-md bg-background border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option>Admin</option><option>Yönetici</option><option>Analist</option><option>Operatör</option><option>İzleyici</option>
                </select>
              </div>
            </div>
            {duzenleme && (
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Durum</label>
                <select
                  value={durum} onChange={(e) => setDurum(e.target.value as Durum)}
                  className="h-10 w-full rounded-md bg-background border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="aktif">Aktif</option>
                  <option value="pasif">Pasif</option>
                  <option value="davetli">Davetli</option>
                  <option value="kilitli">Kilitli</option>
                </select>
              </div>
            )}
            {!duzenleme && (
              <div className="rounded-lg border border-border bg-background/50 p-3 text-xs text-muted-foreground">
                Kullanıcıya bir davet e-postası gönderilecek. İlk girişte şifre belirlemesi ve 2FA kurulumu istenecek.
              </div>
            )}
            <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
              <input
                type="checkbox" checked={iki_faktor} onChange={(e) => setIki_faktor(e.target.checked)}
                className="h-4 w-4 rounded border-input bg-background text-primary focus:ring-2 focus:ring-ring"
              />
              2 faktörlü kimlik doğrulama zorunlu
            </label>
            {hata && (
              <div className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{hata}</div>
            )}
          </div>
          <footer className="h-16 px-5 flex items-center justify-end gap-2 border-t border-border shrink-0">
            <button type="button" onClick={onKapat} className="h-9 px-4 rounded-md border border-input bg-background text-sm hover:bg-accent">Vazgeç</button>
            <button
              type="submit"
              className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 inline-flex items-center gap-2"
            >
              {duzenleme ? <><Check className="w-4 h-4" /> Kaydet</> : <><Send className="w-4 h-4" /> Davet Gönder</>}
            </button>
          </footer>
        </form>
      </aside>
    </div>
  );
}
