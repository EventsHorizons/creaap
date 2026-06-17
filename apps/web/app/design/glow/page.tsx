'use client';

import { PageTransition } from '@/components/motion';
import {
  GlowButton,
  GlowCard,
  GlowInput,
  GlowNavLink,
  GlowHighlight,
} from '@/components/glow';

export default function GlowShowcasePage() {
  return (
    <PageTransition className="max-w-4xl mx-auto px-6 py-16">
      <header className="mb-16">
        <p className="text-sm font-medium text-amethyst mb-2">Design System</p>
        <h1 className="text-4xl font-semibold tracking-tight text-ink mb-4">Glow System</h1>
        <p className="text-[#6C6F7A] max-w-xl leading-relaxed">
          Iluminación ambiental Cursor — blur 20–40px, opacidad baja, 280ms ease. Percibes
          profundidad sin ver el truco.
        </p>
      </header>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Botones</h2>
        <div className="flex flex-wrap gap-4">
          <GlowButton>Primary glow</GlowButton>
          <GlowButton className="bg-white text-ink border border-[#E4DDD4]">
            Secondary glow
          </GlowButton>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Tarjetas</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <GlowCard className="p-6">
            <h3 className="font-semibold text-ink mb-1">Portfolio piece</h3>
            <p className="text-sm text-[#6C6F7A]">Hover para glow difuso progresivo.</p>
          </GlowCard>
          <GlowCard className="p-6">
            <h3 className="font-semibold text-ink mb-1">Artist profile</h3>
            <p className="text-sm text-[#6C6F7A]">Focus-within activa ring ambiental.</p>
          </GlowCard>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Inputs</h2>
        <GlowInput label="Buscar artistas" placeholder="Ilustración, motion, diseño…" />
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Navegación</h2>
        <div className="flex flex-wrap gap-2 p-3 rounded-2xl bg-white/50 border border-[#E4DDD4]/60">
          <GlowNavLink href="/design/glow" label="Glow" />
          <GlowNavLink href="/design/motion" label="Motion" />
          <GlowNavLink href="/design/buttons" label="Botones" />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Destacados</h2>
        <GlowHighlight persistent className="p-6 max-w-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-amethyst mb-2">
            Featured
          </p>
          <h3 className="font-semibold text-ink mb-1">Pro plan</h3>
          <p className="text-sm text-[#6C6F7A]">Glow persistente para elementos premium.</p>
        </GlowHighlight>
      </section>
    </PageTransition>
  );
}
