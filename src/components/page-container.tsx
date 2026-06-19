import { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <div className={`bg-background min-h-screen py-10 sm:py-14 lg:py-20 ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        {children}
      </div>
    </div>
  );
}
