import { HeroCtaButton, Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main>
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-semibold tracking-tight mb-6 text-ink">
          Donde tu estilo encuentra su gente
        </h1>
        <p className="text-lg text-[#6C6F7A] max-w-2xl mx-auto mb-10 leading-relaxed">
          Descubre creativos, muestra tu obra, construye reputación y convierte tu talento en
          oportunidades reales.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <HeroCtaButton href="/explore">Explorar creativos</HeroCtaButton>
          <Button href="/design/buttons" variant="outline" showArrow>
            Ver sistema de botones
          </Button>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-6">
        {[
          { title: 'Discover', desc: 'Scroll vertical, obra a pantalla completa. El algoritmo aprende en silencio.' },
          { title: 'Connect', desc: 'Matches creativos, chat y colaboraciones.' },
          { title: 'Grow', desc: 'Reputación, oportunidades y visibilidad profesional.' },
        ].map((f) => (
          <div key={f.title} className="bg-white border border-[#E4DDD4] rounded-2xl p-6">
            <h3 className="font-semibold text-lg mb-2 text-ink">{f.title}</h3>
            <p className="text-[#6C6F7A] text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
