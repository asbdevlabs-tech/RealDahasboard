import { useMemo, useState } from 'react';
import {
  FileSearch, Calendar, User, Layers, Search, Download, RotateCcw,
  Check, X, AlertTriangle, ShieldAlert, ChevronRight, Activity, Globe,
} from 'lucide-react';
import { cn } from '@/lib/cn';

type Sonuc = 'basarili' | 'basarisiz' | 'engellendi';
type Seviye = 'bilgi' | 'uyari' | 'kritik';

type Log = {
  id: string;
  zaman: string;
  kullanici: { ad: string; email: string; rol: string };
  aksiyon: string;
  modul: string;
  hedef: string;
  ip: string;
  agent: string;
  sonuc: Sonuc;
  seviye: Seviye;
  detay: Record<string, any>;
};

const LOGLAR: Log[] = [
  { id: 'log-2901', zaman: '2026-05-04 09:42:17', kullanici: { ad: 'Enis Zorlu', email: 'enis.zorlu@asbyazilim.com', rol: 'Admin' }, aksiyon: 'Rol güncellendi', modul: 'Yetkilendirme', hedef: 'Rol: Yönetici', ip: '85.102.48.12', agent: 'Chrome 142 / Win11', sonuc: 'basarili', seviye: 'kritik', detay: { eklenenIzin: ['satinalma:onay'], cikarilanIzin: [] } },
  { id: 'log-2900', zaman: '2026-05-04 09:31:02', kullanici: { ad: 'Ayşe Demir', email: 'ayse.demir@modalife.com', rol: 'Yönetici' }, aksiyon: 'Satınalma siparişi onaylandı', modul: 'Satınalma', hedef: 'PO-2026-0418', ip: '193.140.22.5', agent: 'Edge 141 / Win11', sonuc: 'basarili', seviye: 'bilgi', detay: { tutar: 84500, paraBirimi: 'TRY', tedarikci: 'TutkalCo' } },
  { id: 'log-2899', zaman: '2026-05-04 09:14:55', kullanici: { ad: '—', email: 'unknown@—', rol: '—' }, aksiyon: 'Başarısız giriş', modul: 'Auth', hedef: 'admin@productrealtimedashboard.local', ip: '45.155.205.231', agent: 'curl/8.5.0', sonuc: 'basarisiz', seviye: 'uyari', detay: { deneme: 4, sonraki: 'IP geçici engellendi' } },
  { id: 'log-2898', zaman: '2026-05-04 09:12:08', kullanici: { ad: 'Enis Zorlu', email: 'enis.zorlu@asbyazilim.com', rol: 'Admin' }, aksiyon: 'Oturum açıldı', modul: 'Auth', hedef: 'self', ip: '85.102.48.12', agent: 'Chrome 142 / Win11', sonuc: 'basarili', seviye: 'bilgi', detay: { iki_faktor: true } },
  { id: 'log-2897', zaman: '2026-05-04 08:55:33', kullanici: { ad: 'Mehmet Yılmaz', email: 'mehmet.yilmaz@modalife.com', rol: 'Analist' }, aksiyon: 'Rapor dışa aktarıldı', modul: 'MRP & Stok', hedef: 'haftalik-stok-raporu.xlsx', ip: '193.140.22.27', agent: 'Chrome 142 / macOS', sonuc: 'basarili', seviye: 'bilgi', detay: { format: 'xlsx', satir: 1284 } },
  { id: 'log-2896', zaman: '2026-05-04 08:47:12', kullanici: { ad: 'Ayşe Demir', email: 'ayse.demir@modalife.com', rol: 'Yönetici' }, aksiyon: 'Oturum açıldı', modul: 'Auth', hedef: 'self', ip: '193.140.22.5', agent: 'Edge 141 / Win11', sonuc: 'basarili', seviye: 'bilgi', detay: { iki_faktor: true } },
  { id: 'log-2895', zaman: '2026-05-04 08:30:45', kullanici: { ad: 'Hakan Polat', email: 'hakan.polat@modalife.com', rol: 'Operatör' }, aksiyon: 'Hesap kilitlendi', modul: 'Kullanıcılar', hedef: 'self', ip: '10.0.14.88', agent: 'Tablet — Saha', sonuc: 'engellendi', seviye: 'kritik', detay: { sebep: '5 başarısız giriş' } },
  { id: 'log-2894', zaman: '2026-05-04 08:12:00', kullanici: { ad: 'Selin Avcı', email: 'selin.avci@modalife.com', rol: 'Analist' }, aksiyon: 'Fire kaydı düzenlendi', modul: 'Fire Yönetimi', hedef: 'F-2026-1207', ip: '193.140.22.41', agent: 'Chrome 142 / Win11', sonuc: 'basarili', seviye: 'bilgi', detay: { kategori: 'Hammadde fire', miktar: 22.5 } },
  { id: 'log-2893', zaman: '2026-05-04 07:58:21', kullanici: { ad: 'Sistem', email: 'system@—', rol: 'Sistem' }, aksiyon: 'Otomatik yedek alındı', modul: 'Sistem Ayarları', hedef: 'db-backup-2026-05-04.sql.gz', ip: '127.0.0.1', agent: 'Hangfire/Worker', sonuc: 'basarili', seviye: 'bilgi', detay: { boyut_mb: 142, sure_sn: 38 } },
  { id: 'log-2892', zaman: '2026-05-04 07:22:14', kullanici: { ad: 'Mehmet Yılmaz', email: 'mehmet.yilmaz@modalife.com', rol: 'Analist' }, aksiyon: 'Oturum açıldı', modul: 'Auth', hedef: 'self', ip: '193.140.22.27', agent: 'Chrome 142 / macOS', sonuc: 'basarili', seviye: 'bilgi', detay: { iki_faktor: false } },
  { id: 'log-2891', zaman: '2026-05-03 23:44:09', kullanici: { ad: 'Sistem', email: 'system@—', rol: 'Sistem' }, aksiyon: 'Şüpheli erişim engellendi', modul: 'Auth', hedef: 'IP: 91.219.236.18', ip: '91.219.236.18', agent: 'python-requests/2.31', sonuc: 'engellendi', seviye: 'kritik', detay: { sebep: 'Bilinen kötücül IP listesi', ulke: 'RU' } },
  { id: 'log-2890', zaman: '2026-05-03 22:05:11', kullanici: { ad: 'Zeynep Kaya', email: 'zeynep.kaya@modalife.com', rol: 'Operatör' }, aksiyon: 'Üretim girişi yapıldı', modul: 'Operatör', hedef: 'CNC-3 / Vardiya 3', ip: '10.0.14.41', agent: 'Tablet — Saha', sonuc: 'basarili', seviye: 'bilgi', detay: { adet: 142, sure_dk: 380 } },
  { id: 'log-2889', zaman: '2026-05-03 21:50:00', kullanici: { ad: 'Ayşe Demir', email: 'ayse.demir@modalife.com', rol: 'Yönetici' }, aksiyon: 'Sistem ayarı değiştirildi', modul: 'Sistem Ayarları', hedef: 'SMTP / Host', ip: '193.140.22.5', agent: 'Edge 141 / Win11', sonuc: 'basarili', seviye: 'uyari', detay: { eski: 'smtp-old.modalife.local', yeni: 'smtp.modalife.com' } },
  { id: 'log-2888', zaman: '2026-05-03 19:18:32', kullanici: { ad: 'Burak Şen', email: 'burak.sen@modalife.com', rol: 'İzleyici' }, aksiyon: 'Yetkisiz erişim denemesi', modul: 'Yetkilendirme', hedef: 'POST /api/v1/roles', ip: '193.140.22.18', agent: 'Chrome 142 / Win11', sonuc: 'engellendi', seviye: 'uyari', detay: { gerekenIzin: 'yetkilendirme:yaz', mevcutRol: 'İzleyici' } },
  { id: 'log-2887', zaman: '2026-05-03 18:31:55', kullanici: { ad: 'Ali Arslan', email: 'ali.arslan@modalife.com', rol: 'Operatör' }, aksiyon: 'Şifre değiştirildi', modul: 'Kullanıcılar', hedef: 'self', ip: '10.0.14.55', agent: 'Tablet — Saha', sonuc: 'basarili', seviye: 'bilgi', detay: {} },
];

const SONUC_STILI: Record<Sonuc, { renk: string; etiket: string; ikon: React.ReactNode }> = {
  basarili: { renk: 'bg-success/15 text-success border-success/30', etiket: 'Başarılı', ikon: <Check className="w-3 h-3" /> },
  basarisiz: { renk: 'bg-warning/15 text-warning border-warning/30', etiket: 'Başarısız', ikon: <X className="w-3 h-3" /> },
  engellendi: { renk: 'bg-destructive/15 text-destructive border-destructive/30', etiket: 'Engellendi', ikon: <ShieldAlert className="w-3 h-3" /> },
};

const SEVIYE_NOKTA: Record<Seviye, string> = {
  bilgi: 'bg-slate-400',
  uyari: 'bg-warning',
  kritik: 'bg-destructive animate-pulse',
};

export default function Audit() {
  const [arama, setArama] = useState('');
  const [modulFiltresi, setModulFiltresi] = useState<string>('hepsi');
  const [sonucFiltresi, setSonucFiltresi] = useState<Sonuc | 'hepsi'>('hepsi');
  const [seviyeFiltresi, setSeviyeFiltresi] = useState<Seviye | 'hepsi'>('hepsi');
  const [tarihAraligi, setTarihAraligi] = useState<'24sa' | '7g' | '30g' | 'tumu'>('24sa');
  const [seciliId, setSeciliId] = useState<string | null>(LOGLAR[0].id);

  const filtreli = useMemo(() => {
    return LOGLAR.filter((l) => {
      if (modulFiltresi !== 'hepsi' && l.modul !== modulFiltresi) return false;
      if (sonucFiltresi !== 'hepsi' && l.sonuc !== sonucFiltresi) return false;
      if (seviyeFiltresi !== 'hepsi' && l.seviye !== seviyeFiltresi) return false;
      if (arama) {
        const q = arama.toLowerCase();
        return (
          l.aksiyon.toLowerCase().includes(q) ||
          l.kullanici.ad.toLowerCase().includes(q) ||
          l.kullanici.email.toLowerCase().includes(q) ||
          l.hedef.toLowerCase().includes(q) ||
          l.ip.includes(q) ||
          l.id.includes(q)
        );
      }
      return true;
    });
  }, [arama, modulFiltresi, sonucFiltresi, seviyeFiltresi]);

  const sayilar = useMemo(() => ({
    toplam: LOGLAR.length,
    bugun: LOGLAR.filter((l) => l.zaman.startsWith('2026-05-04')).length,
    kritik: LOGLAR.filter((l) => l.seviye === 'kritik').length,
    engellendi: LOGLAR.filter((l) => l.sonuc === 'engellendi').length,
  }), []);

  const moduller = useMemo(() => Array.from(new Set(LOGLAR.map((l) => l.modul))).sort(), []);
  const secili = LOGLAR.find((l) => l.id === seciliId);

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <FileSearch className="w-6 h-6 text-primary" /> Audit Log <span className="text-muted-foreground font-normal text-base">— Information & Denetim</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Kim, ne zaman, hangi modülde ne yaptı — değişmez kayıt. Filtre, ara, dışa aktar.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-md border border-input bg-background overflow-hidden">
            {(['24sa', '7g', '30g', 'tumu'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setTarihAraligi(v)}
                className={cn(
                  'h-9 px-3 text-sm transition-colors',
                  tarihAraligi === v ? 'bg-primary text-primary-foreground' : 'hover:bg-accent text-muted-foreground'
                )}
              >
                {v === '24sa' ? 'Son 24sa' : v === '7g' ? '7 gün' : v === '30g' ? '30 gün' : 'Tümü'}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent">
            <Download className="w-4 h-4" /> Dışa Aktar
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiKarti etiket="Toplam Kayıt" deger={sayilar.toplam} ikon={<Activity className="w-4 h-4" />} />
        <KpiKarti etiket="Bugün" deger={sayilar.bugun} ikon={<Calendar className="w-4 h-4" />} ton="primary" />
        <KpiKarti etiket="Kritik" deger={sayilar.kritik} ikon={<AlertTriangle className="w-4 h-4" />} ton="destructive" />
        <KpiKarti etiket="Engellendi" deger={sayilar.engellendi} ikon={<ShieldAlert className="w-4 h-4" />} ton="warning" />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <section className="col-span-12 lg:col-span-8 rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-2 p-3 border-b border-border flex-wrap">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={arama}
                onChange={(e) => setArama(e.target.value)}
                placeholder="Kullanıcı, aksiyon, IP veya kayıt ID ara…"
                className="w-full h-9 pl-9 pr-3 rounded-md bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <SelectFiltre ikon={<Layers className="w-4 h-4" />} deger={modulFiltresi} onChange={setModulFiltresi}
              secenekler={[{ v: 'hepsi', l: 'Tüm modüller' }, ...moduller.map((m) => ({ v: m, l: m }))]} />
            <SelectFiltre ikon={<Check className="w-4 h-4" />} deger={sonucFiltresi} onChange={(v) => setSonucFiltresi(v as any)}
              secenekler={[
                { v: 'hepsi', l: 'Tüm sonuçlar' }, { v: 'basarili', l: 'Başarılı' },
                { v: 'basarisiz', l: 'Başarısız' }, { v: 'engellendi', l: 'Engellendi' },
              ]} />
            <SelectFiltre ikon={<AlertTriangle className="w-4 h-4" />} deger={seviyeFiltresi} onChange={(v) => setSeviyeFiltresi(v as any)}
              secenekler={[
                { v: 'hepsi', l: 'Tüm seviyeler' }, { v: 'bilgi', l: 'Bilgi' },
                { v: 'uyari', l: 'Uyarı' }, { v: 'kritik', l: 'Kritik' },
              ]} />
            <button
              onClick={() => { setArama(''); setModulFiltresi('hepsi'); setSonucFiltresi('hepsi'); setSeviyeFiltresi('hepsi'); }}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md text-sm text-muted-foreground hover:bg-accent"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[640px] overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card/95 backdrop-blur z-10">
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="px-4 py-2.5 font-medium">Zaman</th>
                  <th className="px-4 py-2.5 font-medium">Kullanıcı</th>
                  <th className="px-4 py-2.5 font-medium">Aksiyon</th>
                  <th className="px-4 py-2.5 font-medium">Modül</th>
                  <th className="px-4 py-2.5 font-medium">Sonuç</th>
                </tr>
              </thead>
              <tbody>
                {filtreli.map((l) => (
                  <tr
                    key={l.id}
                    onClick={() => setSeciliId(l.id)}
                    className={cn(
                      'border-b border-border last:border-0 hover:bg-accent/30 cursor-pointer transition-colors',
                      seciliId === l.id && 'bg-accent/40'
                    )}
                  >
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className={cn('w-1.5 h-1.5 rounded-full', SEVIYE_NOKTA[l.seviye])} />
                        <span className="font-mono text-xs text-muted-foreground">{l.zaman}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="leading-tight">
                        <div className="text-sm">{l.kullanici.ad}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{l.kullanici.rol}</div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="leading-tight">
                        <div className="text-sm">{l.aksiyon}</div>
                        <div className="text-xs text-muted-foreground truncate max-w-[260px]">{l.hedef}</div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground text-xs">{l.modul}</td>
                    <td className="px-4 py-2.5">
                      <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border', SONUC_STILI[l.sonuc].renk)}>
                        {SONUC_STILI[l.sonuc].ikon} {SONUC_STILI[l.sonuc].etiket}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtreli.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-12 text-center text-sm text-muted-foreground">Bu filtreyle eşleşen kayıt yok.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="p-2.5 border-t border-border text-xs text-muted-foreground text-center font-mono">
            {filtreli.length} / {LOGLAR.length} kayıt · değişmez (immutable) — kayıtlar silinemez
          </div>
        </section>

        <aside className="col-span-12 lg:col-span-4">
          {secili ? (
            <div className="rounded-xl border border-border bg-card sticky top-20">
              <header className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="font-mono text-xs text-muted-foreground">{secili.id}</div>
                  <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border', SONUC_STILI[secili.sonuc].renk)}>
                    {SONUC_STILI[secili.sonuc].ikon} {SONUC_STILI[secili.sonuc].etiket}
                  </span>
                </div>
                <h3 className="text-base font-semibold mt-2">{secili.aksiyon}</h3>
                <p className="text-xs text-muted-foreground mt-1">{secili.zaman}</p>
              </header>
              <div className="p-4 space-y-3 text-sm">
                <DetaySatir ikon={<User className="w-3.5 h-3.5" />} label="Kullanıcı" deger={
                  <div className="text-right leading-tight">
                    <div>{secili.kullanici.ad}</div>
                    <div className="text-xs text-muted-foreground font-mono">{secili.kullanici.email}</div>
                  </div>
                } />
                <DetaySatir ikon={<ShieldAlert className="w-3.5 h-3.5" />} label="Rol" deger={secili.kullanici.rol} />
                <DetaySatir ikon={<Layers className="w-3.5 h-3.5" />} label="Modül" deger={secili.modul} />
                <DetaySatir ikon={<ChevronRight className="w-3.5 h-3.5" />} label="Hedef" deger={<span className="font-mono text-xs">{secili.hedef}</span>} />
                <DetaySatir ikon={<Globe className="w-3.5 h-3.5" />} label="IP" deger={<span className="font-mono text-xs">{secili.ip}</span>} />
                <DetaySatir ikon={<Activity className="w-3.5 h-3.5" />} label="User-Agent" deger={<span className="text-xs text-muted-foreground">{secili.agent}</span>} />
              </div>
              <div className="px-4 pb-4">
                <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-muted-foreground mb-1.5">Detay</div>
                <pre className="bg-background border border-border rounded-md p-3 text-xs font-mono overflow-x-auto leading-relaxed">
{JSON.stringify(secili.detay, null, 2)}
                </pre>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center text-sm text-muted-foreground">
              Detay için bir kayıt seçin.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

function KpiKarti({ etiket, deger, ikon, ton }: { etiket: string; deger: number; ikon: React.ReactNode; ton?: 'success' | 'destructive' | 'primary' | 'warning' }) {
  const tonClass = ton === 'success' ? 'text-success' : ton === 'destructive' ? 'text-destructive' : ton === 'primary' ? 'text-primary' : ton === 'warning' ? 'text-warning' : 'text-foreground';
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground font-mono">
        <span>{etiket}</span>
        <span className={tonClass}>{ikon}</span>
      </div>
      <div className={cn('text-2xl font-semibold mt-1 tabular-nums', tonClass)}>{deger}</div>
    </div>
  );
}

function SelectFiltre({ ikon, deger, onChange, secenekler }: { ikon: React.ReactNode; deger: string; onChange: (v: string) => void; secenekler: { v: string; l: string }[] }) {
  return (
    <div className="relative">
      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">{ikon}</span>
      <select value={deger} onChange={(e) => onChange(e.target.value)}
        className="h-9 pl-8 pr-7 rounded-md bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer">
        {secenekler.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
      </select>
    </div>
  );
}

function DetaySatir({ ikon, label, deger }: { ikon: React.ReactNode; label: string; deger: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-2 text-muted-foreground text-xs uppercase tracking-wider font-mono">{ikon} {label}</div>
      <div className="text-right">{deger}</div>
    </div>
  );
}
