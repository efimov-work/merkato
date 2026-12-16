'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export default function PageMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="page-stage">
      {children}
    </div>
  );
}
