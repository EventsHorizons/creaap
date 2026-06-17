'use client';

import { useState } from 'react';
import { Plus, Settings, Heart, Share2 } from 'lucide-react';
import {
  Button,
  IconButton,
  FabButton,
  HeroCtaButton,
} from '@/components/ui/button';

function StateRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-4 border-b border-[#E4DDD4]/80 last:border-0">
      <span className="w-28 shrink-0 text-xs font-medium uppercase tracking-wider text-[#6C6F7A]">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export default function ButtonShowcasePage() {
  const [loading, setLoading] = useState(false);

  const simulateLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1800);
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <header className="mb-16">
        <p className="text-sm font-medium text-amethyst mb-2">Design System</p>
        <h1 className="text-4xl font-semibold tracking-tight text-ink mb-4">
          Premium Button System
        </h1>
        <p className="text-[#6C6F7A] max-w-xl leading-relaxed">
          Cursor-grade microinteractions · 48px · radius 16px · Framer Motion · accesible.
        </p>
      </header>

      <section className="mb-16">
        <h2 className="text-lg font-semibold mb-6">Variantes</h2>
        <div className="rounded-2xl border border-[#E4DDD4] bg-white/60 p-6 sm:p-8">
          <StateRow label="Primary">
            <Button variant="primary">Continuar</Button>
            <Button variant="primary" leftIcon={<Heart className="size-[18px]" strokeWidth={1.75} />}>
              Seguir
            </Button>
          </StateRow>
          <StateRow label="Secondary">
            <Button variant="secondary">Ver portfolio</Button>
            <Button variant="secondary" showArrow>
              Solicitar demo
            </Button>
          </StateRow>
          <StateRow label="Outline">
            <Button variant="outline">Explorar más</Button>
            <Button variant="outline" showArrow>
              Conoce más
            </Button>
          </StateRow>
          <StateRow label="Ghost">
            <Button variant="ghost">Cancelar</Button>
          </StateRow>
          <StateRow label="Loading">
            <Button variant="primary" loading={loading} onClick={simulateLoad}>
              {loading ? 'Enviando' : 'Simular carga'}
            </Button>
            <Button variant="outline" loading>
              Guardando
            </Button>
          </StateRow>
          <StateRow label="Disabled">
            <Button variant="primary" disabled>
              No disponible
            </Button>
            <Button variant="outline" disabled>
              Deshabilitado
            </Button>
          </StateRow>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-lg font-semibold mb-6">Icon · FAB · Hero</h2>
        <div className="rounded-2xl border border-[#E4DDD4] bg-white/60 p-6 sm:p-8 flex flex-wrap items-center gap-6">
          <IconButton
            icon={<Settings className="size-[18px]" strokeWidth={1.75} />}
            label="Ajustes"
          />
          <IconButton
            variant="ghost"
            icon={<Share2 className="size-[18px]" strokeWidth={1.75} />}
            label="Compartir"
          />
          <IconButton
            variant="outline"
            icon={<Heart className="size-[18px]" strokeWidth={1.75} />}
            label="Me gusta"
          />
          <FabButton icon={<Plus className="size-6" strokeWidth={2} />} label="Crear" />
          <HeroCtaButton>Explorar creativos</HeroCtaButton>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-6">Responsive</h2>
        <div className="rounded-2xl border border-[#E4DDD4] bg-white/60 p-6 sm:p-8">
          <Button variant="primary" fullWidth className="sm:w-auto">
            Full width en mobile
          </Button>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <Button variant="ghost" fullWidth className="sm:flex-1">
              Cancelar
            </Button>
            <Button variant="primary" fullWidth className="sm:flex-1">
              Confirmar
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
