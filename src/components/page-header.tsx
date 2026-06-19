import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  animate?: boolean;
  className?: string;
}

export function PageHeader({ title, subtitle, animate = false, className = "" }: PageHeaderProps) {
  const content = (
    <>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
        {title}
      </h1>
      <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
        {subtitle}
      </p>
    </>
  );

  if (animate) {
    return (
      <motion.div
        className={`text-center max-w-2xl mx-auto mb-10 sm:mb-14 ${className}`}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <div className={`text-center max-w-2xl mx-auto mb-10 sm:mb-14 ${className}`}>
      {content}
    </div>
  );
}
