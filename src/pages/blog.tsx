import { blogPosts } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { PageContainer } from "@/components/page-container";
import { AnimatedCard } from "@/components/animated-card";

export default function Blog() {
  return (
    <PageContainer className="lg:py-24">
      <PageHeader
        title="Wellness Journal"
        subtitle="Insights, recipes, and guides to help you live a naturally vibrant life."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
        {blogPosts.map((post, index) => (
          <AnimatedCard
            key={post.id}
            index={index}
            className="bg-card rounded-2xl p-6 sm:p-8 border border-card-border shadow-sm hover:shadow-md transition-shadow group flex flex-col"
          >
            <div className="flex items-center gap-2 text-sm text-secondary font-semibold mb-3">
              <Calendar size={15} />
              <time>{post.date}</time>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
              <Link href="#">{post.title}</Link>
            </h2>
            <p className="text-muted-foreground text-base mb-6 flex-1 leading-relaxed">
              {post.excerpt}
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-primary font-semibold text-base hover:text-primary/80 transition-colors mt-auto"
              aria-label={`Read article: ${post.title}`}
            >
              Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedCard>
        ))}
      </div>
    </PageContainer>
  );
}
