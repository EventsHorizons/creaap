'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';
import { glowClasses } from '@/lib/glow';

export interface GlowNavLinkProps {
  href: string;
  label: string;
  className?: string;
}

/** Navigation item with ambient hover glow — active route persists glow. */
export function GlowNavLink({ href, label, className }: GlowNavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      data-active={active ? 'true' : undefined}
      className={cn(
        glowClasses({ variant: 'nav', active }),
        'inline-flex items-center px-3 py-2 rounded-xl text-sm font-medium',
        'text-[#6C6F7A] hover:text-ink',
        active && 'text-ink',
        className,
      )}
    >
      {label}
    </Link>
  );
}
