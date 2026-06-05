import { blogPosts } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Blog() {
  return (
    <div className="bg-background min-h-screen py-10 sm:py-14 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">

        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Wellness Journal
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Insights, recipes, and guides to help you live a naturally vibrant life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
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
            </motion.article>
          ))}
        </div>

      </div>
    </div>
  );
}
