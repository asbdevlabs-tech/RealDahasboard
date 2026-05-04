import { Construction } from 'lucide-react';

export default function Placeholder({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">Sıradaki yapım fazında detaylandırılacak.</p>
      </header>
      <div className="bg-card border border-border rounded-xl p-12 grid place-items-center text-center">
        <div className="w-12 h-12 rounded-lg bg-primary/10 grid place-items-center mb-4">
          <Construction className="w-6 h-6 text-primary" />
        </div>
        <div className="text-lg font-medium">{title} — yakında</div>
        {desc && <p className="text-sm text-muted-foreground mt-2 max-w-lg">{desc}</p>}
        <p className="text-xs text-muted-foreground mt-4 max-w-lg">
          Komuta Merkezi HTML referansındaki tasarımdan port edilecek.
          Yönetici sayfası tam implement edilmiş durumda — diğerleri sırayla gelecek.
        </p>
      </div>
    </div>
  );
}
