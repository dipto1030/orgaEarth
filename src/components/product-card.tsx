import { Link } from "wouter";
import { Star, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart-context";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    weight: string;
    description: string;
    rating: number;
    reviews: number;
    image: string;
  };
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-card-border flex flex-col"
      data-testid={`card-product-${product.slug}`}
    >
      <Link href={`/products/${product.slug}`} className="relative block overflow-hidden bg-muted/30">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur text-foreground text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
          {product.weight}
        </div>
      </Link>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={15}
              className={i < Math.floor(product.rating) ? "text-accent fill-accent" : "text-muted-foreground"}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="font-serif text-lg sm:text-xl font-semibold text-foreground hover:text-primary transition-colors mb-1.5 leading-snug"
        >
          {product.name}
        </Link>

        <p className="text-muted-foreground text-sm sm:text-base mb-4 line-clamp-2 flex-1 leading-relaxed">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-auto">
          <span className="text-xl sm:text-2xl font-bold text-foreground">£{product.price.toFixed(2)}</span>
          <Button
            onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, image: product.image })}
            className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm h-10 px-4 text-sm font-semibold gap-1.5 shrink-0"
            data-testid={`button-add-cart-${product.slug}`}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={16} />
            <span className="hidden xs:inline sm:inline">Add</span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
