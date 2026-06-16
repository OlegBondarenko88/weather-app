import type { ReactNode } from 'react';

type PageContainerProps = {
  children: ReactNode;
  className?: string;
};

export function PageContainer({
  children,
  className = '',
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto flex w-full max-w-3xl flex-col gap-6 ${className}`}
    >
      {children}
    </div>
  );
}
