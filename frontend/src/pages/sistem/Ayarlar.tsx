import { useState } from 'react';
import {
  Settings, Building2, Mail, Bell, Palette, Plug, Database, Shield,
  Check, AlertTriangle, Info, Save, RotateCcw, Eye, EyeOff, ExternalLink,
  Globe, Clock, Hash, Server, Send,
} from 'lucide-react';
import { cn } from '@/lib/cn';

type SekmeAnahtar = 'genel' | 'smtp' | 'bildirim' | 'gorunum' | 'entegrasyon' | 'yedekleme' | 'guvenlik';

const SEKMELER: { anahtar: SekmeAnahtar; etiket: string; ikon: React.ReactNode; aciklama: string }[] = [
  { anahtar: 'genel', etiket: 'Genel', ikon: <Building2 className="w-4 h-4" />, aciklama: 'Şirket bilgileri, dil, saat dilimi' },
  { anahtar: 'smtp', etiket: 'SMTP / E-posta', ikon: <Mail className="w-4 h-4" />, aciklama: 'Giden e-posta sunucusu' },
  { anahtar: 'bildirim', etiket: 'Bildirimler', ikon: <Bell className="w-4 h-4" />, aciklama: 'Kanallar ve eşik değerler' },
  { anahtar: 'gorunum', etiket: 'Görünüm', ikon: <Palette className="w-4 h-4" />, aciklama: 'Tema, marka, logo' },
  { anahtar: 'entegrasyon', etiket: 'Entegrasyonlar', ikon: <Plug className="w-4 h-4" />, aciklama: 'API, webhook, üçüncü taraf' },
  { anahtar: 'yedekleme', etiket: 'Yedekleme', ikon: <Database className="w-4 h-4" />, aciklama: 'Otomatik yedek ve saklama' },
  { anahtar: 'guvenlik', etiket: 'Güvenlik', ikon: <Shield className="w-4 h-4" />, aciklama: 'Şifre, 2FA, oturum politikaları' },
];

export default function Ayarlar() {
  const [sekme, setSekme] = useState<SekmeAnahtar>('genel');
  const [degisiklikVar, setDegisiklikVar] = useState(false);

  function kaydet() { setDegisiklikVar(false); }
  function geriAl() { setDegisiklikVar(false); }

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-primary" /> Sistem Ayarları
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Genel konfigürasyon, e-posta, bildirim, tema, entegrasyonlar ve güvenlik politikaları.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {degisiklikVar && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-warning/15 text-warning text-xs border border-warning/30">
              <AlertTriangle className="w-3.5 h-3.5" /> Kaydedilmemiş değişiklik
            </span>
          )}
          <button
            disabled={!degisiklikVar}
            onClick={geriAl}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" /> Geri Al
          </button>
          <button
            disabled={!degisiklikVar}
            onClick={kaydet}
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" /> Kaydet
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-4">
        <aside className="col-span-12 lg:col-span-3">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-3 border-b border-border text-[10px] uppercase tracking-[0.2em] font-mono text-muted-foreground">
              Bölümler
            </div>
            <nav className="p-2 space-y-1">
              {SEKMELER.map((s) => (
                <button
                  key={s.anahtar}
                  onClick={() => setSekme(s.anahtar)}
                  className={cn(
                    'w-full flex items-start gap-3 px-3 py-2.5 rounded-md text-left transition-colors',
                    sekme === s.anahtar
                      ? 'bg-primary/15 text-primary border border-primary/30'
                      : 'border border-transparent hover:bg-accent/40 text-muted-foreground hover:text-foreground'
                  )}
                >
                  <span className={cn('mt-0.5', sekme === s.anahtar ? 'text-primary' : '')}>{s.ikon}</span>
                  <div className="leading-tight">
                    <div className="text-sm font-medium">{s.etiket}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{s.aciklama}</div>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        <section className="col-span-12 lg:col-span-9 space-y-4" onChange={() => setDegisiklikVar(true)}>
          {sekme === 'genel' && <Genel />}
          {sekme === 'smtp' && <Smtp />}
          {sekme === 'bildirim' && <Bildirim />}
          {sekme === 'gorunum' && <Gorunum />}
          {sekme === 'entegrasyon' && <Entegrasyon />}
          {sekme === 'yedekleme' && <Yedekleme />}
          {sekme === 'guvenlik' && <Guvenlik />}
        </section>
      </div>
    </div>
  );
}

function Bolum({ baslik, aciklama, children }: { baslik: string; aciklama?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <header className="px-5 py-4 border-b border-border">
        <h2 className="text-base font-semibold">{baslik}</h2>
        {aciklama && <p className="text-xs text-muted-foreground mt-0.5">{aciklama}</p>}
      </header>
      <div className="p-5 space-y-5">{children}</div>
    </div>
  );
}

function Alan({ etiket, ipucu, children }: { etiket: string; ipucu?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
      <div className="md:pt-2">
        <label className="text-sm font-medium">{etiket}</label>
        {ipucu && <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{ipucu}</p>}
      </div>
      <div className="md:col-span-2">{children}</div>
    </div>
  );
}

const inputCls = 'h-10 w-full rounded-md bg-background border border-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring';
const selectCls = inputCls + ' cursor-pointer';

function Switch({ acik, onChange, etiket, aciklama }: { acik?: boolean; onChange?: (v: boolean) => void; etiket: string; aciklama?: string }) {
  const [v, setV] = useState(acik ?? false);
  function tikla() { setV(!v); onChange?.(!v); }
  return (
    <button onClick={tikla} type="button" className="w-full flex items-start justify-between gap-4 p-3 rounded-md border border-border bg-background/40 hover:bg-background transition-colors text-left">
      <div className="leading-tight">
        <div className="text-sm font-medium">{etiket}</div>
        {aciklama && <div className="text-xs text-muted-foreground mt-0.5">{aciklama}</div>}
      </div>
      <span className={cn('shrink-0 w-10 h-6 rounded-full transition-colors relative', v ? 'bg-primary' : 'bg-muted')}>
        <span className={cn('absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform', v && 'translate-x-4')} />
      </span>
    </button>
  );
}

function Genel() {
  return (
    <>
      <Bolum baslik="Şirket Bilgileri" aciklama="Faturalama, e-posta imzaları ve raporlarda kullanılır.">
        <Alan etiket="Şirket Adı">
          <input className={inputCls} defaultValue="Modalife Mobilya A.Ş." />
        </Alan>
        <Alan etiket="Marka Adı" ipucu="Uygulama başlığında görünür.">
          <input className={inputCls} defaultValue="ProductionRealtimeDashboard" />
        </Alan>
        <Alan etiket="Vergi No / VKN">
          <input className={inputCls} defaultValue="6210123456" />
        </Alan>
        <Alan etiket="Adres">
          <textarea rows={3} className={cn(inputCls, 'h-auto py-2 resize-none')} defaultValue="Kırıkkale Organize Sanayi Bölgesi, 4. Cad. No: 12, 71450" />
        </Alan>
      </Bolum>

      <Bolum baslik="Bölgesel" aciklama="Tarih, saat ve para birimi formatları.">
        <Alan etiket="Dil">
          <select className={selectCls} defaultValue="tr">
            <option value="tr">Türkçe</option><option value="en">English</option>
          </select>
        </Alan>
        <Alan etiket="Saat Dilimi">
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select className={cn(selectCls, 'pl-9')} defaultValue="Europe/Istanbul">
              <option>Europe/Istanbul</option><option>UTC</option><option>Europe/Berlin</option>
            </select>
          </div>
        </Alan>
        <Alan etiket="Para Birimi">
          <select className={selectCls} defaultValue="TRY">
            <option>TRY — Türk Lirası</option><option>EUR — Euro</option><option>USD — US Dollar</option>
          </select>
        </Alan>
        <Alan etiket="Hafta Başlangıcı">
          <select className={selectCls} defaultValue="pazartesi">
            <option value="pazartesi">Pazartesi</option><option value="pazar">Pazar</option>
          </select>
        </Alan>
      </Bolum>

      <Bolum baslik="Üretim Vardiyaları">
        <Alan etiket="Vardiya 1">
          <div className="grid grid-cols-2 gap-2"><input className={inputCls} defaultValue="08:00" /><input className={inputCls} defaultValue="16:00" /></div>
        </Alan>
        <Alan etiket="Vardiya 2">
          <div className="grid grid-cols-2 gap-2"><input className={inputCls} defaultValue="16:00" /><input className={inputCls} defaultValue="00:00" /></div>
        </Alan>
        <Alan etiket="Vardiya 3">
          <div className="grid grid-cols-2 gap-2"><input className={inputCls} defaultValue="00:00" /><input className={inputCls} defaultValue="08:00" /></div>
        </Alan>
      </Bolum>
    </>
  );
}

function Smtp() {
  const [parolaGoster, setParolaGoster] = useState(false);
  const [test, setTest] = useState<'idle' | 'gondiriliyor' | 'basarili' | 'basarisiz'>('idle');

  function testEt() {
    setTest('gondiriliyor');
    setTimeout(() => setTest(Math.random() > 0.3 ? 'basarili' : 'basarisiz'), 1200);
  }

  return (
    <>
      <Bolum baslik="SMTP Sunucusu" aciklama="Bildirim, davet ve rapor e-postaları bu sunucudan gönderilir.">
        <Alan etiket="Host">
          <div className="relative">
            <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input className={cn(inputCls, 'pl-9 font-mono')} defaultValue="smtp.modalife.com" />
          </div>
        </Alan>
        <Alan etiket="Port">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={587} />
        </Alan>
        <Alan etiket="Şifreleme">
          <select className={selectCls} defaultValue="starttls">
            <option value="none">Yok</option><option value="ssl">SSL/TLS</option><option value="starttls">STARTTLS</option>
          </select>
        </Alan>
        <Alan etiket="Kullanıcı Adı">
          <input className={cn(inputCls, 'font-mono')} defaultValue="noreply@modalife.com" />
        </Alan>
        <Alan etiket="Şifre">
          <div className="relative">
            <input type={parolaGoster ? 'text' : 'password'} className={cn(inputCls, 'pr-10 font-mono')} defaultValue="*****************" />
            <button type="button" onClick={() => setParolaGoster((v) => !v)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-muted-foreground hover:bg-accent">
              {parolaGoster ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </Alan>
        <Alan etiket="Gönderen">
          <input className={inputCls} defaultValue="ProductionRealtimeDashboard <noreply@modalife.com>" />
        </Alan>
      </Bolum>

      <Bolum baslik="Test Et" aciklama="Mevcut ayarlarla bir test e-postası gönder.">
        <div className="flex items-center gap-3 flex-wrap">
          <input type="email" placeholder="test-alici@sirket.com" className={cn(inputCls, 'max-w-sm')} defaultValue="enis.zorlu@asbyazilim.com" />
          <button onClick={testEt} disabled={test === 'gondiriliyor'}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
            <Send className="w-4 h-4" /> {test === 'gondiriliyor' ? 'Gönderiliyor…' : 'Test Gönder'}
          </button>
          {test === 'basarili' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-success/15 text-success text-xs border border-success/30">
              <Check className="w-3.5 h-3.5" /> Başarılı — e-posta gönderildi
            </span>
          )}
          {test === 'basarisiz' && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-destructive/15 text-destructive text-xs border border-destructive/30">
              <AlertTriangle className="w-3.5 h-3.5" /> Bağlantı reddedildi — Host/Port kontrol et
            </span>
          )}
        </div>
      </Bolum>
    </>
  );
}

function Bildirim() {
  return (
    <>
      <Bolum baslik="Bildirim Kanalları" aciklama="Her olay için aktif kanalları seç.">
        <div className="space-y-2">
          <Switch acik={true} etiket="E-posta" aciklama="SMTP üzerinden gönderim" />
          <Switch acik={true} etiket="Anlık (in-app) bildirimler" aciklama="Üst bardaki çan ikonu" />
          <Switch acik={false} etiket="SMS" aciklama="Twilio entegrasyonu — Entegrasyonlar bölümünden yapılandır" />
          <Switch acik={true} etiket="Slack / Teams Webhook" aciklama="Kritik olaylar için" />
          <Switch acik={false} etiket="Mobil push" aciklama="Saha Şefi mobil uygulaması için" />
        </div>
      </Bolum>

      <Bolum baslik="Eşik & Aciliyet">
        <Alan etiket="Stok Kritik Eşiği" ipucu="Stok bu yüzde altına düşerse bildirim üretilir.">
          <div className="relative">
            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="number" className={cn(inputCls, 'pl-9 font-mono')} defaultValue={15} />
          </div>
        </Alan>
        <Alan etiket="Hat Verim Düşüş Alarmı" ipucu="Verim bu eşiğin altına %. düşerse alarm.">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={75} />
        </Alan>
        <Alan etiket="Kalite Hata Oranı Eşiği">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={3.5} step={0.1} />
        </Alan>
        <Alan etiket="Sessiz Saatler" ipucu="Bu aralıkta sadece kritik bildirimler iletilir.">
          <div className="grid grid-cols-2 gap-2"><input className={inputCls} defaultValue="22:00" /><input className={inputCls} defaultValue="07:00" /></div>
        </Alan>
      </Bolum>
    </>
  );
}

function Gorunum() {
  const [tema, setTema] = useState<'koyu' | 'acik' | 'sistem'>('koyu');
  const renkler = [
    { ad: 'Mavi', val: 'hsl(217, 91%, 60%)' },
    { ad: 'Mor', val: 'hsl(262, 83%, 58%)' },
    { ad: 'Teal', val: 'hsl(173, 80%, 40%)' },
    { ad: 'Amber', val: 'hsl(38, 92%, 50%)' },
    { ad: 'Pembe', val: 'hsl(330, 81%, 60%)' },
  ];

  return (
    <>
      <Bolum baslik="Tema">
        <Alan etiket="Görünüm">
          <div className="grid grid-cols-3 gap-2">
            {(['koyu', 'acik', 'sistem'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTema(t)}
                className={cn(
                  'rounded-md border p-3 text-sm transition-all',
                  tema === t
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-input bg-background text-muted-foreground hover:border-primary/40'
                )}
              >
                {t === 'koyu' ? '🌙 Koyu' : t === 'acik' ? '☀️ Açık' : '💻 Sistem'}
              </button>
            ))}
          </div>
        </Alan>
        <Alan etiket="Vurgu Rengi">
          <div className="flex items-center gap-2 flex-wrap">
            {renkler.map((r, i) => (
              <button key={r.ad} title={r.ad}
                className={cn('w-9 h-9 rounded-md border-2 transition-all', i === 0 ? 'border-foreground' : 'border-transparent hover:scale-110')}
                style={{ backgroundColor: r.val }}
              />
            ))}
          </div>
        </Alan>
        <Alan etiket="Yoğunluk">
          <div className="grid grid-cols-3 gap-2">
            {['Sıkı', 'Normal', 'Geniş'].map((y, i) => (
              <button key={y} className={cn('h-10 rounded-md border text-sm', i === 1 ? 'border-primary bg-primary/10 text-primary' : 'border-input bg-background text-muted-foreground')}>{y}</button>
            ))}
          </div>
        </Alan>
      </Bolum>

      <Bolum baslik="Marka">
        <Alan etiket="Logo (Aydınlık)" ipucu="SVG veya PNG (max 256KB). Beyaz arka plan üzerinde görünür.">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-md border border-dashed border-border bg-background grid place-items-center text-muted-foreground text-xs">96×96</div>
            <button className="h-10 px-4 rounded-md border border-input bg-background text-sm hover:bg-accent">Yükle</button>
          </div>
        </Alan>
        <Alan etiket="Logo (Karanlık)">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-md border border-dashed border-border bg-card grid place-items-center text-muted-foreground text-xs">96×96</div>
            <button className="h-10 px-4 rounded-md border border-input bg-background text-sm hover:bg-accent">Yükle</button>
          </div>
        </Alan>
        <Alan etiket="Favicon">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md border border-dashed border-border bg-background" />
            <button className="h-10 px-4 rounded-md border border-input bg-background text-sm hover:bg-accent">Yükle</button>
          </div>
        </Alan>
      </Bolum>
    </>
  );
}

function Entegrasyon() {
  const ent = [
    { ad: 'Logo Tiger 3', tip: 'ERP', durum: 'bagli', tarih: '2026-04-22 14:10', aciklama: 'Stok ve fatura verileri senkron' },
    { ad: 'CANIAS ERP', tip: 'ERP', durum: 'bagli', tarih: '2026-03-18 09:00', aciklama: 'Üretim emirleri çekiliyor' },
    { ad: 'Microsoft Teams', tip: 'Mesajlaşma', durum: 'bagli', tarih: '2026-04-30 11:22', aciklama: 'Kritik alarm webhook\'u' },
    { ad: 'Slack', tip: 'Mesajlaşma', durum: 'bagli_degil', aciklama: 'Bağlamak için yetkilendirin' },
    { ad: 'Twilio SMS', tip: 'Bildirim', durum: 'bagli_degil', aciklama: 'Saha şefleri için SMS bildirim' },
    { ad: 'Power BI', tip: 'Analitik', durum: 'bagli', tarih: '2026-04-28 16:40', aciklama: 'Veri seti otomatik yenileniyor' },
    { ad: 'Azure AD / Entra ID', tip: 'Kimlik', durum: 'bagli_degil', aciklama: 'SSO için' },
    { ad: 'IoT Hub (CNC sensörleri)', tip: 'IoT', durum: 'bagli', tarih: '2026-05-04 09:42', aciklama: '14 cihaz bağlı, 2 sn veri akışı' },
  ];

  return (
    <>
      <Bolum baslik="Aktif Entegrasyonlar" aciklama="Üçüncü taraf servisler, ERP'ler ve IoT.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {ent.map((e) => (
            <div key={e.ad} className="rounded-lg border border-border bg-background/40 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-medium flex items-center gap-2">
                    {e.ad}
                    <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground border border-border px-1.5 py-0.5 rounded">{e.tip}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{e.aciklama}</p>
                  {e.tarih && <div className="text-[10px] font-mono text-muted-foreground mt-1.5">son senkron: {e.tarih}</div>}
                </div>
                {e.durum === 'bagli' ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border bg-success/15 text-success border-success/30 shrink-0">
                    <Check className="w-3 h-3" /> Bağlı
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border bg-muted/30 text-muted-foreground border-border shrink-0">
                    Bağlı değil
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button className="h-8 px-3 rounded-md border border-input bg-background text-xs hover:bg-accent inline-flex items-center gap-1.5">
                  {e.durum === 'bagli' ? 'Yapılandır' : 'Bağla'}
                  <ExternalLink className="w-3 h-3" />
                </button>
                {e.durum === 'bagli' && (
                  <button className="h-8 px-3 rounded-md text-xs text-destructive hover:bg-destructive/10">Bağlantıyı Kes</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Bolum>

      <Bolum baslik="API Erişimi" aciklama="Dış sistemlerin bu kuruluma erişmesi için anahtar.">
        <Alan etiket="API Anahtarı">
          <div className="flex items-center gap-2">
            <input readOnly className={cn(inputCls, 'font-mono')} value="prtd_live_4a8f...c2d9" />
            <button className="h-10 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent shrink-0">Kopyala</button>
            <button className="h-10 px-3 rounded-md border border-destructive/40 bg-destructive/10 text-destructive text-sm hover:bg-destructive/15 shrink-0">Yenile</button>
          </div>
        </Alan>
        <Alan etiket="Webhook URL" ipucu="Olay bildirimlerinin gönderileceği adres.">
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input className={cn(inputCls, 'pl-9 font-mono')} placeholder="https://api.sirket.com/webhooks/prtd" />
          </div>
        </Alan>
      </Bolum>
    </>
  );
}

function Yedekleme() {
  return (
    <>
      <Bolum baslik="Otomatik Yedekleme">
        <Alan etiket="Sıklık">
          <select className={selectCls} defaultValue="gunluk">
            <option value="saatlik">Saatlik</option>
            <option value="gunluk">Günlük</option>
            <option value="haftalik">Haftalık</option>
          </select>
        </Alan>
        <Alan etiket="Saat" ipucu="Sistem yükünün düşük olduğu saatler önerilir.">
          <input className={inputCls} defaultValue="03:00" />
        </Alan>
        <Alan etiket="Saklama Süresi" ipucu="Bu süreden eski yedekler otomatik silinir.">
          <select className={selectCls} defaultValue="30">
            <option value="7">7 gün</option><option value="30">30 gün</option><option value="90">90 gün</option><option value="365">1 yıl</option>
          </select>
        </Alan>
        <Alan etiket="Hedef" ipucu="Yedeklerin yazıldığı konum.">
          <select className={selectCls} defaultValue="s3">
            <option value="local">Yerel disk</option>
            <option value="s3">Amazon S3 / S3 uyumlu</option>
            <option value="azure">Azure Blob</option>
          </select>
        </Alan>
      </Bolum>

      <Bolum baslik="Son Yedekler">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
            <tr><th className="py-2 font-medium">Zaman</th><th className="py-2 font-medium">Boyut</th><th className="py-2 font-medium">Süre</th><th className="py-2 font-medium">Durum</th><th className="py-2 font-medium text-right">İşlem</th></tr>
          </thead>
          <tbody>
            {[
              { z: '2026-05-04 03:00', b: '142 MB', s: '38 sn', d: 'basarili' },
              { z: '2026-05-03 03:00', b: '138 MB', s: '36 sn', d: 'basarili' },
              { z: '2026-05-02 03:00', b: '141 MB', s: '37 sn', d: 'basarili' },
              { z: '2026-05-01 03:00', b: '—', s: '—', d: 'basarisiz' },
            ].map((y, i) => (
              <tr key={i} className="border-b border-border last:border-0">
                <td className="py-2.5 font-mono text-xs">{y.z}</td>
                <td className="py-2.5 text-muted-foreground">{y.b}</td>
                <td className="py-2.5 text-muted-foreground">{y.s}</td>
                <td className="py-2.5">
                  {y.d === 'basarili' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border bg-success/15 text-success border-success/30"><Check className="w-3 h-3" /> Başarılı</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border bg-destructive/15 text-destructive border-destructive/30"><AlertTriangle className="w-3 h-3" /> Başarısız</span>
                  )}
                </td>
                <td className="py-2.5 text-right">
                  <button className="text-xs text-primary hover:underline mr-3">İndir</button>
                  <button className="text-xs text-muted-foreground hover:text-foreground">Geri Yükle</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="inline-flex items-center gap-2 h-9 px-3 rounded-md border border-input bg-background text-sm hover:bg-accent">
          <Database className="w-4 h-4" /> Şimdi Yedek Al
        </button>
      </Bolum>
    </>
  );
}

function Guvenlik() {
  return (
    <>
      <Bolum baslik="Şifre Politikası">
        <Alan etiket="Min. Uzunluk">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={10} />
        </Alan>
        <div className="space-y-2">
          <Switch acik={true} etiket="Büyük harf gerekli" />
          <Switch acik={true} etiket="Sayı gerekli" />
          <Switch acik={true} etiket="Özel karakter gerekli" />
          <Switch acik={false} etiket="Tarihsel şifre kontrolü" aciklama="Son 5 şifre tekrar kullanılamaz." />
        </div>
        <Alan etiket="Şifre Geçerlilik Süresi" ipucu="Kullanıcılar bu sürede şifrelerini değiştirmek zorunda.">
          <select className={selectCls} defaultValue="90">
            <option value="0">Süresiz</option><option value="30">30 gün</option><option value="60">60 gün</option><option value="90">90 gün</option>
          </select>
        </Alan>
      </Bolum>

      <Bolum baslik="İki Faktörlü Kimlik Doğrulama">
        <div className="space-y-2">
          <Switch acik={true} etiket="Admin ve Yönetici için zorunlu" />
          <Switch acik={false} etiket="Tüm kullanıcılar için zorunlu" />
          <Switch acik={true} etiket="TOTP uygulamaları (Google Authenticator, Authy)" />
          <Switch acik={false} etiket="SMS ile doğrulama" aciklama="Twilio gerekli" />
        </div>
      </Bolum>

      <Bolum baslik="Oturum">
        <Alan etiket="Erişim Token Süresi (dk)">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={60} />
        </Alan>
        <Alan etiket="Yenileme Token Süresi (gün)">
          <input type="number" className={cn(inputCls, 'font-mono')} defaultValue={7} />
        </Alan>
        <Alan etiket="Atıl oturum kapanma">
          <select className={selectCls} defaultValue="30">
            <option value="0">Hiç</option><option value="15">15 dk</option><option value="30">30 dk</option><option value="60">1 saat</option>
          </select>
        </Alan>
      </Bolum>

      <div className="rounded-xl border border-warning/40 bg-warning/10 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div className="text-xs text-warning leading-relaxed">
          Bu bölümdeki değişiklikler tüm aktif oturumları etkileyebilir.
          Şifre politikası sıkılaştırıldığında uyumsuz şifrelere sahip kullanıcılar bir sonraki girişte yeni şifre belirlemek zorunda kalır.
        </div>
      </div>
    </>
  );
}
