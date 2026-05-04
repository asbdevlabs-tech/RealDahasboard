import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck, Plus, Download, Upload, Lock,
  Check, Minus, Users as UsersIcon, Layers, AlertTriangle,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/cn';
import {
  useRolesStore, MODULLER, TUM_IZINLER,
  type Izin, type ModulAnahtar, type Rol,
} from '@/store/roles';

const IZIN_LISTESI: { anahtar: Izin; etiket: string; renk: string }[] = [
  { anahtar: 'oku', etiket: 'Oku', renk: 'bg-slate-500/15 text-slate-300 border-slate-500/30' },
  { anahtar: 'yaz', etiket: 'Yaz', renk: 'bg-blue-500/15 text-blue-300 border-blue-500/30' },
  { anahtar: 'sil', etiket: 'Sil', renk: 'bg-destructive/15 text-destructive border-destructive/30' },
  { anahtar: 'export', etiket: 'Dışa Aktar', renk: 'bg-teal-500/15 text-teal-300 border-teal-500/30' },
  { anahtar: 'onay', etiket: 'Onay', renk: 'bg-purple-500/15 text-purple-300 border-purple-500/30' },
];

export default function Yetkilendirme() {
  const kayitliRoller = useRolesStore((s) => s.roller);
  const rolGuncelle = useRolesStore((s) => s.rolGuncelle);

  const [taslakIzinler, setTaslakIzinler] = useState<Rol['izinler']>({});
  const [seciliRolId, setSeciliRolId] = useState<string>(kayitliRoller[1]?.id ?? kayitliRoller[0].id);
  const [degisiklikVar, setDegisiklikVar] = useState(false);

  const seciliRol = kayitliRoller.find((r) => r.id === seciliRolId) ?? kayitliRoller[0];

  // Seçili rol değişince taslağı kayıtlı veriyle senkronla
  useEffect(() => {
    setTaslakIzinler(seciliRol.izinler);
    setDegisiklikVar(false);
  }, [seciliRolId, seciliRol.izinler]);

  // Görünümde kullanılan: taslak + sistem rolü için kayıt
  const aktifIzinler = degisiklikVar ? taslakIzinler : seciliRol.izinler;

  const gruplar = useMemo(() => {
    const g: Record<string, typeof MODULLER> = {};
    MODULLER.forEach((m) => { (g[m.grup] ??= []).push(m); });
    return g;
  }, []);

  function toggle(modul: ModulAnahtar, izin: Izin) {
    if (seciliRol.sistem) return;
    setTaslakIzinler((mevcut) => {
      const liste = mevcut[modul] ?? [];
      const yeniListe = liste.includes(izin) ? liste.filter((x) => x !== izin) : [...liste, izin];
      return { ...mevcut, [modul]: yeniListe };
    });
    setDegisiklikVar(true);
  }

  function modulHepsi(modul: ModulAnahtar, deger: boolean) {
    if (seciliRol.sistem) return;
    setTaslakIzinler((mevcut) => ({ ...mevcut, [modul]: deger ? [...TUM_IZINLER] : [] }));
    setDegisiklikVar(true);
  }

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" /> Yetkilendirme
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Roller ve modül-bazlı izin matrisi (RBAC). Sol panelden rol seç, sağ panelden izinleri düzenle.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent">
            <Upload className="w-4 h-4" /> İçe Aktar
          </button>
          <button className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent">
            <Download className="w-4 h-4" /> Dışa Aktar
          </button>
          <button className="inline-flex items-center gap-2 h-9 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90">
            <Plus className="w-4 h-4" /> Yeni Rol
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-4">
        <aside className="col-span-12 lg:col-span-3 space-y-2">
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono px-1">Roller</div>
          {kayitliRoller.map((r) => (
            <button
              key={r.id}
              onClick={() => setSeciliRolId(r.id)}
              className={cn(
                'w-full text-left rounded-xl border p-3 transition-all',
                seciliRolId === r.id
                  ? 'border-primary bg-primary/10 shadow-sm shadow-primary/10'
                  : 'border-border bg-card hover:border-primary/40 hover:bg-card/70'
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className={cn('w-4 h-4', seciliRolId === r.id ? 'text-primary' : 'text-muted-foreground')} />
                  <span className="font-medium">{r.ad}</span>
                  {r.sistem && <Lock className="w-3 h-3 text-muted-foreground" />}
                </div>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1 font-mono">
                  <UsersIcon className="w-3 h-3" /> {r.kullaniciSayisi}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed line-clamp-2">{r.aciklama}</p>
            </button>
          ))}
        </aside>

        <section className="col-span-12 lg:col-span-9 space-y-4">
          <div className="rounded-xl border border-border bg-card">
            <div className="p-4 border-b border-border flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{seciliRol.ad}</h2>
                  {seciliRol.sistem ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-muted/40 text-muted-foreground text-xs border border-border">
                      <Lock className="w-3 h-3" /> Sistem rolü — değiştirilemez
                    </span>
                  ) : degisiklikVar ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-warning/15 text-warning text-xs border border-warning/30">
                      <AlertTriangle className="w-3 h-3" /> Kaydedilmemiş değişiklik
                    </span>
                  ) : null}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{seciliRol.aciklama}</p>
              </div>
              {!seciliRol.sistem && (
                <button
                  disabled={!degisiklikVar}
                  onClick={() => {
                    rolGuncelle(seciliRolId, taslakIzinler);
                    setDegisiklikVar(false);
                    toast.success(`${seciliRol.ad} rolü güncellendi`);
                  }}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Check className="w-3.5 h-3.5" /> Kaydet
                </button>
              )}
            </div>

            <div className="p-4 flex items-center gap-2 border-b border-border">
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">İzin türleri:</span>
              {IZIN_LISTESI.map((iz) => (
                <span key={iz.anahtar} className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border', iz.renk)}>
                  {iz.etiket}
                </span>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                    <th className="px-4 py-3 font-medium sticky left-0 bg-card">Modül</th>
                    {IZIN_LISTESI.map((iz) => (
                      <th key={iz.anahtar} className="px-4 py-3 font-medium text-center">{iz.etiket}</th>
                    ))}
                    <th className="px-4 py-3 font-medium text-center">Tümü</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(gruplar).map(([grup, modulList]) => (
                    <Fragment key={grup}>
                      <tr className="bg-muted/20">
                        <td colSpan={IZIN_LISTESI.length + 2} className="px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] font-mono text-muted-foreground">
                          <Layers className="w-3 h-3 inline mr-1.5" />{grup}
                        </td>
                      </tr>
                      {modulList.map((m) => {
                        const mevcut = aktifIzinler[m.anahtar] ?? [];
                        const hepsi = mevcut.length === IZIN_LISTESI.length;
                        const hicbiri = mevcut.length === 0;
                        return (
                          <tr key={m.anahtar} className="border-b border-border last:border-0 hover:bg-accent/20">
                            <td className="px-4 py-2.5 sticky left-0 bg-card font-medium">{m.ad}</td>
                            {IZIN_LISTESI.map((iz) => {
                              const acik = mevcut.includes(iz.anahtar);
                              return (
                                <td key={iz.anahtar} className="px-4 py-2.5 text-center">
                                  <button
                                    disabled={seciliRol.sistem}
                                    onClick={() => toggle(m.anahtar, iz.anahtar)}
                                    className={cn(
                                      'w-7 h-7 rounded-md grid place-items-center transition-all border',
                                      acik
                                        ? 'bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20'
                                        : 'bg-background border-input text-muted-foreground hover:border-primary/40 hover:text-primary',
                                      seciliRol.sistem && 'cursor-not-allowed opacity-70'
                                    )}
                                  >
                                    {acik ? <Check className="w-3.5 h-3.5" /> : <Minus className="w-3 h-3 opacity-40" />}
                                  </button>
                                </td>
                              );
                            })}
                            <td className="px-4 py-2.5 text-center">
                              <button
                                disabled={seciliRol.sistem}
                                onClick={() => modulHepsi(m.anahtar, !hepsi)}
                                className={cn(
                                  'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border transition-colors',
                                  hepsi ? 'border-success/40 bg-success/15 text-success'
                                    : hicbiri ? 'border-input bg-background text-muted-foreground hover:bg-accent'
                                    : 'border-warning/40 bg-warning/15 text-warning',
                                  seciliRol.sistem && 'cursor-not-allowed opacity-70'
                                )}
                              >
                                {hepsi ? 'Tümü' : hicbiri ? 'Yok' : 'Kısmi'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Aktif Modül</div>
              <div className="text-2xl font-semibold mt-1 tabular-nums">
                {Object.values(aktifIzinler).filter((s) => (s?.length ?? 0) > 0).length}
                <span className="text-sm text-muted-foreground font-normal"> / {MODULLER.length}</span>
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Toplam İzin</div>
              <div className="text-2xl font-semibold mt-1 tabular-nums text-primary">
                {Object.values(aktifIzinler).reduce((acc, s) => acc + (s?.length ?? 0), 0)}
              </div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Bu Role Sahip Kullanıcı</div>
              <div className="text-2xl font-semibold mt-1 tabular-nums">{seciliRol.kullaniciSayisi}</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
