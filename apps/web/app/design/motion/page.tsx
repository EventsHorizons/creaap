'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  HoverLift,
  PressScale,
  MotionCard,
  MotionModal,
  MotionNavItem,
  PageTransition,
  MotionTooltip,
  FloatingElement,
  MagneticButton,
} from '@/components/motion';

export default function MotionShowcasePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <PageTransition className="max-w-4xl mx-auto px-6 py-16">
      <header className="mb-16 motion-fade-up">
        <p className="text-sm font-medium text-amethyst mb-2">Design System</p>
        <h1 className="text-4xl font-semibold tracking-tight text-ink mb-4">Motion System</h1>
        <p className="text-[#6C6F7A] max-w-xl leading-relaxed">
          Spring 400/25/0.8 · 280ms · cubic-bezier(0.22, 1, 0.36, 1) — sensación Cursor.
        </p>
      </header>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-2">Magnetic Hover</h2>
        <p className="text-sm text-[#6C6F7A] mb-6 max-w-lg">
          Acerca el cursor — el botón se desplaza hacia el puntero (máx. 10px) con spring 350/22/0.8.
        </p>
        <div className="flex flex-wrap items-center gap-6 py-8 px-4 rounded-2xl border border-dashed border-[#E4DDD4]/80 bg-white/40">
          <MagneticButton variant="primary">Empezar gratis</MagneticButton>
          <MagneticButton variant="outline">Ver demo</MagneticButton>
          <MagneticButton variant="ghost">Documentación</MagneticButton>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Hover & Press</h2>
        <div className="flex flex-wrap gap-4">
          <HoverLift glow className="px-6 py-3 rounded-2xl bg-white border border-[#E4DDD4] cursor-default">
            HoverLift
          </HoverLift>
          <PressScale className="px-6 py-3 rounded-2xl bg-ink text-ivory cursor-default">
            PressScale
          </PressScale>
          <MotionTooltip content="Tooltip elegante">
            <Button variant="outline">Con tooltip</Button>
          </MotionTooltip>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Cards</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <MotionCard className="p-6">
            <h3 className="font-semibold text-ink mb-1">Discover</h3>
            <p className="text-sm text-[#6C6F7A]">Enter fade-up + hover lift sutil.</p>
          </MotionCard>
          <MotionCard className="p-6" interactive={false}>
            <h3 className="font-semibold text-ink mb-1">Estático</h3>
            <p className="text-sm text-[#6C6F7A]">Solo animación de entrada.</p>
          </MotionCard>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-lg font-semibold mb-4">Modal & Navigation</h2>
        <div className="flex flex-wrap items-center gap-6">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Abrir modal
          </Button>
          <MotionNavItem href="/design/motion" label="Nav animado" />
        </div>
        <MotionModal open={modalOpen} onClose={() => setModalOpen(false)} title="Colaboración">
          <p className="text-sm text-[#6C6F7A] mb-6 leading-relaxed">
            Panel con spring enter — backdrop fade progresivo.
          </p>
          <Button variant="primary" fullWidth onClick={() => setModalOpen(false)}>
            Entendido
          </Button>
        </MotionModal>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4">Floating</h2>
        <FloatingElement className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E4DDD4] shadow-motion-rest">
          <Sparkles className="size-4 text-amethyst" />
          <span className="text-sm font-medium text-ink">Efecto flotante suave</span>
        </FloatingElement>
      </section>
    </PageTransition>
  );
}
