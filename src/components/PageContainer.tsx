import type { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[var(--section-max-width)] px-[var(--section-px)] ${className}`.trim()}
    >
      {children}
    </div>
  );
}
