import { ReactNode } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: number;
  showCount?: boolean;
  reviewCount?: number;
  className?: string;
  children?: ReactNode;
}

export function StarRating({ rating, size = 15, showCount = false, reviewCount, className = "", children }: StarRatingProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < Math.floor(rating) ? "text-accent fill-accent" : "text-muted-foreground"}
        />
      ))}
      {showCount && reviewCount !== undefined && (
        <span className="text-sm font-medium ml-1 text-muted-foreground">
          {rating} ({reviewCount} reviews)
        </span>
      )}
      {children}
    </div>
  );
}
