'use client';



import Link from 'next/link';

import { Button } from '@/components/ui/button';



export function HeaderActions() {

  return (

    <div className="flex items-center gap-2 sm:gap-3">

      <Button variant="ghost" size="sm" href="/design/buttons">

        Iniciar sesión

      </Button>

      <Button variant="primary" size="sm" href="/explore">

        Explorar

      </Button>

    </div>

  );

}



/** Text links for design pages — desktop nav */

export function HeaderNavLinks() {

  return (

    <nav className="hidden md:flex items-center gap-6 text-sm text-[#6C6F7A]">

      <Link href="/explore" className="hover:text-ink transition-colors duration-[var(--btn-duration)] ease-[var(--btn-ease)]">

        Explorar

      </Link>

      <Link href="/design/glow" className="hover:text-ink transition-colors duration-[var(--btn-duration)] ease-[var(--btn-ease)]">

        Glow

      </Link>

      <Link href="/design/buttons" className="hover:text-ink transition-colors duration-[var(--btn-duration)] ease-[var(--btn-ease)]">

        Botones

      </Link>

      <Link href="/design/motion" className="hover:text-ink transition-colors duration-[var(--btn-duration)] ease-[var(--btn-ease)]">

        Motion

      </Link>

    </nav>

  );

}

