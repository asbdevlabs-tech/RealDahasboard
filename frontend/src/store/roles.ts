import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Izin = 'oku' | 'yaz' | 'sil' | 'export' | 'onay';

export type ModulAnahtar =
  | 'yonetici' | 'forecast' | 'planlamaci' | 'saha' | 'operator' | 'bolum'
  | 'mrp' | 'satinalma' | 'fire' | 'memnuniyet'
  | 'kullanicilar' | 'yetkilendirme' | 'audit' | 'ayarlar';

export type Modul = { anahtar: ModulAnahtar; ad: string; grup: string };

export type Rol = {
  id: string;
  ad: string;
  aciklama: string;
  kullaniciSayisi: number;
  sistem: boolean;
  izinler: Partial<Record<ModulAnahtar, Izin[]>>;
};

export const MODULLER: Modul[] = [
  { anahtar: 'yonetici', ad: 'Yönetici Dashboard', grup: 'Strateji' },
  { anahtar: 'forecast', ad: 'Forecast & Talep', grup: 'Strateji' },
  { anahtar: 'planlamaci', ad: 'Planlamacı', grup: 'Üretim' },
  { anahtar: 'saha', ad: 'Saha Şefi', grup: 'Üretim' },
  { anahtar: 'operator', ad: 'Operatör', grup: 'Üretim' },
  { anahtar: 'bolum', ad: 'Bölüm Detayı', grup: 'Üretim' },
  { anahtar: 'mrp', ad: 'MRP & Stok', grup: 'Tedarik' },
  { anahtar: 'satinalma', ad: 'Satınalma', grup: 'Tedarik' },
  { anahtar: 'fire', ad: 'Fire Yönetimi', grup: 'Kalite' },
  { anahtar: 'memnuniyet', ad: 'Memnuniyet & SSH', grup: 'Kalite' },
  { anahtar: 'kullanicilar', ad: 'Kullanıcılar', grup: 'Sistem' },
  { anahtar: 'yetkilendirme', ad: 'Yetkilendirme', grup: 'Sistem' },
  { anahtar: 'audit', ad: 'Audit Log', grup: 'Sistem' },
  { anahtar: 'ayarlar', ad: 'Sistem Ayarları', grup: 'Sistem' },
];

export const TUM_IZINLER: Izin[] = ['oku', 'yaz', 'sil', 'export', 'onay'];

export const ROLLER_BASLANGIC: Rol[] = [
  {
    id: 'r-admin', ad: 'Admin', aciklama: 'Tüm modüllerde tam yetki — sistem rolü, silinemez.',
    kullaniciSayisi: 1, sistem: true,
    izinler: Object.fromEntries(MODULLER.map((m) => [m.anahtar, [...TUM_IZINLER]])),
  },
  {
    id: 'r-yonetici', ad: 'Yönetici', aciklama: 'Tüm dashboardları görür, planlama ve satınalmada onay verebilir.',
    kullaniciSayisi: 2, sistem: false,
    izinler: {
      yonetici: ['oku', 'export'], forecast: ['oku', 'yaz', 'export'],
      planlamaci: ['oku', 'yaz', 'onay', 'export'], saha: ['oku', 'export'],
      operator: ['oku'], bolum: ['oku', 'export'],
      mrp: ['oku', 'yaz', 'export'], satinalma: ['oku', 'yaz', 'onay', 'export'],
      fire: ['oku', 'yaz', 'export'], memnuniyet: ['oku', 'export'],
      audit: ['oku'], ayarlar: ['oku'],
    },
  },
  {
    id: 'r-analist', ad: 'Analist', aciklama: 'Veri analizi, rapor oluşturma ve dışa aktarma yetkileri.',
    kullaniciSayisi: 3, sistem: false,
    izinler: {
      yonetici: ['oku', 'export'], forecast: ['oku', 'yaz', 'export'],
      planlamaci: ['oku', 'export'], bolum: ['oku', 'export'],
      mrp: ['oku', 'export'], fire: ['oku', 'yaz', 'export'],
      memnuniyet: ['oku', 'export'], audit: ['oku', 'export'],
    },
  },
  {
    id: 'r-operator', ad: 'Operatör', aciklama: 'Saha kullanıcıları — kendi hattındaki üretim verilerini girer.',
    kullaniciSayisi: 4, sistem: false,
    izinler: {
      operator: ['oku', 'yaz'], saha: ['oku'], bolum: ['oku'],
      fire: ['oku', 'yaz'],
    },
  },
  {
    id: 'r-izleyici', ad: 'İzleyici', aciklama: 'Sadece izleme — hiçbir veri değiştirilemez.',
    kullaniciSayisi: 2, sistem: false,
    izinler: Object.fromEntries(MODULLER.filter((m) => m.grup !== 'Sistem').map((m) => [m.anahtar, ['oku' as Izin]])),
  },
];

interface RolesState {
  roller: Rol[];
  rolGuncelle: (id: string, izinler: Rol['izinler']) => void;
  sifirla: () => void;
}

export const useRolesStore = create<RolesState>()(
  persist(
    (set) => ({
      roller: ROLLER_BASLANGIC,
      rolGuncelle: (id, izinler) => set((s) => ({
        roller: s.roller.map((r) => (r.id === id ? { ...r, izinler } : r)),
      })),
      sifirla: () => set({ roller: ROLLER_BASLANGIC }),
    }),
    { name: 'prtd.roles', version: 1 }
  )
);
