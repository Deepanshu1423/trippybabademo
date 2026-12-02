'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

export function PageEntrance({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <div key={pathname} className="page-entrance"><div className="page-opening-curtain" aria-hidden="true"/>{children}</div>;
}
