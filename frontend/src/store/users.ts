import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Durum = 'aktif' | 'pasif' | 'davetli' | 'kilitli';
export type Rol = 'Admin' | 'Yönetici' | 'Analist' | 'Operatör' | 'İzleyici';

export type Kullanici = {
  id: string;
  adSoyad: string;
  email: string;
  rol: Rol;
  departman: string;
  durum: Durum;
  sonGiris: string;
  olusturma: string;
  iki_faktor: boolean;
};

export const KULLANICILAR_BASLANGIC: Kullanici[] = [
  { id: 'u-001', adSoyad: 'Enis Zorlu', email: 'enis.zorlu@asbyazilim.com', rol: 'Admin', departman: 'Yönetim', durum: 'aktif', sonGiris: '2026-05-04 09:12', olusturma: '2025-11-02', iki_faktor: true },
  { id: 'u-002', adSoyad: 'Ayşe Demir', email: 'ayse.demir@modalife.com', rol: 'Yönetici', departman: 'Üretim', durum: 'aktif', sonGiris: '2026-05-04 08:47', olusturma: '2026-01-15', iki_faktor: true },
  { id: 'u-003', adSoyad: 'Mehmet Yılmaz', email: 'mehmet.yilmaz@modalife.com', rol: 'Analist', departman: 'Planlama', durum: 'aktif', sonGiris: '2026-05-04 07:22', olusturma: '2026-02-01', iki_faktor: false },
  { id: 'u-004', adSoyad: 'Zeynep Kaya', email: 'zeynep.kaya@modalife.com', rol: 'Operatör', departman: 'CNC Hattı', durum: 'aktif', sonGiris: '2026-05-03 22:05', olusturma: '2026-02-12', iki_faktor: false },
  { id: 'u-005', adSoyad: 'Ali Arslan', email: 'ali.arslan@modalife.com', rol: 'Operatör', departman: 'Montaj', durum: 'aktif', sonGiris: '2026-05-03 18:31', olusturma: '2026-02-18', iki_faktor: false },
  { id: 'u-006', adSoyad: 'Burak Şen', email: 'burak.sen@modalife.com', rol: 'İzleyici', departman: 'Satış', durum: 'aktif', sonGiris: '2026-05-02 14:10', olusturma: '2026-03-04', iki_faktor: true },
  { id: 'u-007', adSoyad: 'Selin Avcı', email: 'selin.avci@modalife.com', rol: 'Analist', departman: 'Kalite', durum: 'pasif', sonGiris: '2026-04-12 11:45', olusturma: '2026-01-22', iki_faktor: true },
  { id: 'u-008', adSoyad: 'Hakan Polat', email: 'hakan.polat@modalife.com', rol: 'Operatör', departman: 'Boya', durum: 'kilitli', sonGiris: '2026-04-28 09:00', olusturma: '2026-03-15', iki_faktor: false },
  { id: 'u-009', adSoyad: 'Deniz Tunç', email: 'deniz.tunc@modalife.com', rol: 'Yönetici', departman: 'Satınalma', durum: 'davetli', sonGiris: '—', olusturma: '2026-05-03', iki_faktor: false },
  { id: 'u-010', adSoyad: 'Cem Yıldız', email: 'cem.yildiz@modalife.com', rol: 'İzleyici', departman: 'Depo', durum: 'aktif', sonGiris: '2026-05-04 06:55', olusturma: '2026-03-28', iki_faktor: false },
  { id: 'u-011', adSoyad: 'Pelin Korkmaz', email: 'pelin.korkmaz@modalife.com', rol: 'Analist', departman: 'Finans', durum: 'aktif', sonGiris: '2026-05-04 09:30', olusturma: '2026-04-01', iki_faktor: true },
  { id: 'u-012', adSoyad: 'Onur Çelik', email: 'onur.celik@modalife.com', rol: 'Operatör', departman: 'Sevkiyat', durum: 'davetli', sonGiris: '—', olusturma: '2026-05-04', iki_faktor: false },
];

interface UsersState {
  kullanicilar: Kullanici[];
  ekle: (k: Kullanici) => void;
  guncelle: (id: string, p: Partial<Kullanici>) => void;
  sil: (id: string) => void;
  sifirla: () => void;
}

export const useUsersStore = create<UsersState>()(
  persist(
    (set) => ({
      kullanicilar: KULLANICILAR_BASLANGIC,
      ekle: (k) => set((s) => ({ kullanicilar: [k, ...s.kullanicilar] })),
      guncelle: (id, p) => set((s) => ({
        kullanicilar: s.kullanicilar.map((k) => (k.id === id ? { ...k, ...p } : k)),
      })),
      sil: (id) => set((s) => ({ kullanicilar: s.kullanicilar.filter((k) => k.id !== id) })),
      sifirla: () => set({ kullanicilar: KULLANICILAR_BASLANGIC }),
    }),
    { name: 'prtd.users', version: 1 }
  )
);
