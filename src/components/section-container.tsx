import { ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  background?: string;
  className?: string;
}

export function SectionContainer({ children, background = "bg-background", className = "" }: SectionContainerProps) {
  return (
    <section className={`py-12 sm:py-16 lg:py-24 ${background} ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        {children}
      </div>
    </section>
  );
}
