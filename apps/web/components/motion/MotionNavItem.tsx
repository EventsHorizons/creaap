'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { navItemVariants, navUnderlineVariants, MOTION_SPRING } from '@/lib/motion';

export interface MotionNavItemProps {
  href: string;
  label: string;
  className?: string;
}

/** Navigation link — subtle slide + underline grow. */
export function MotionNavItem({ href, label, className }: MotionNavItemProps) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.div
      className={cn('relative', className)}
      initial="rest"
      whileHover="hover"
      animate={active ? 'active' : 'rest'}
      variants={navItemVariants}
      transition={MOTION_SPRING}
    >
      <Link
        href={href}
        className={cn(
          'text-sm font-medium transition-colors duration-[var(--motion-duration)]',
          active ? 'text-ink' : 'text-[#6C6F7A] hover:text-ink',
        )}
      >
        {label}
      </Link>
      <motion.span
        className="absolute -bottom-1 left-0 right-0 h-px bg-amethyst origin-left"
        variants={navUnderlineVariants}
        transition={MOTION_SPRING}
      />
    </motion.div>
  );
}
