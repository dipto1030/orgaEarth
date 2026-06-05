import { useParams } from "wouter";
import { products } from "@/lib/data";
import { useCart } from "@/components/cart-context";
import { Star, ShieldCheck, Leaf, Package, Minus, Plus, ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import NotFound from "./not-found";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return <NotFound />;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({ id: product.id, name: product.name, price: product.price, image: product.image });
    }
    setQuantity(1);
  };

  return (
    <div className="bg-background min-h-screen py-6 sm:py-10 lg:py-16">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Back link */}
        <Link href="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-medium mb-6 sm:mb-8">
          <ArrowLeft size={16} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

          {/* Image — not sticky on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl sm:rounded-3xl overflow-hidden bg-muted/30 aspect-square lg:aspect-[4/5] lg:sticky lg:top-28 self-start"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Title & Rating */}
            <div className="mb-5">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-foreground mb-3 leading-snug">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? "text-accent fill-accent" : "text-muted-foreground"}
                    />
                  ))}
                  <span className="text-sm font-medium ml-1 text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
                </div>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                  {product.weight}
                </span>
              </div>
              <p className="text-3xl font-bold text-foreground">£{product.price.toFixed(2)}</p>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
              {product.longDescription}
            </p>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col gap-3 mb-8 pb-8 border-b border-border">
              {/* Quantity row */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-foreground w-20 shrink-0">Quantity</span>
                <div className="flex items-center border border-border rounded-full px-3 py-1.5 bg-card gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
                    aria-label="Decrease quantity"
                    data-testid="button-qty-decrease"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="font-bold text-lg w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
                    aria-label="Increase quantity"
                    data-testid="button-qty-increase"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {/* Add to cart — full width on mobile */}
              <Button
                onClick={handleAddToCart}
                size="lg"
                className="w-full rounded-full text-base font-semibold bg-primary hover:bg-primary/90 h-13 gap-2"
                data-testid={`button-add-cart-detail-${product.slug}`}
              >
                <ShoppingCart size={20} />
                Add to Cart — £{(product.price * quantity).toFixed(2)}
              </Button>
            </div>

            {/* Info sections */}
            <div className="space-y-7">
              <div>
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold mb-4 text-foreground">
                  <Leaf className="text-primary shrink-0" size={20} /> Key Benefits
                </h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 text-muted-foreground text-base">
                      <ShieldCheck className="text-secondary shrink-0 mt-0.5" size={18} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-2 font-serif text-xl font-semibold mb-3 text-foreground">
                  <Package className="text-primary shrink-0" size={20} /> How to Use
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base">{product.howToUse}</p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold mb-2 text-foreground">Ingredients</h3>
                <p className="text-muted-foreground text-base">{product.ingredients}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
