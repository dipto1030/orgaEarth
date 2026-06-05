import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { motion } from "framer-motion";

export default function Products() {
  return (
    <div className="bg-background min-h-screen py-10 sm:py-14 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Superfoods
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Premium, 100% natural organic powders and seeds — sourced sustainably to support your daily wellness journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
