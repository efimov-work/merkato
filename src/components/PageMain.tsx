/// <reference types="react/canary" />

'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition, type ReactNode } from 'react';

export default function PageMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} enter="mercato-page" exit="mercato-page" default="none">
      {children}
    </ViewTransition>
  );
}
