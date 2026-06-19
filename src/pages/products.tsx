import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { PageHeader } from "@/components/page-header";
import { PageContainer } from "@/components/page-container";

export default function Products() {
  return (
    <PageContainer>
      <PageHeader
        title="Our Superfoods"
        subtitle="Premium, 100% natural organic powders and seeds — sourced sustainably to support your daily wellness journey."
        animate
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </PageContainer>
  );
}
