import { Link } from "wouter";
import { ArrowRight, Leaf, ShieldCheck, Heart, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";
import { motion } from "framer-motion";
import heroImg from "@/assets/images/moringa.png";

const trustBadges = [
  { icon: Leaf, title: "100% Natural & Pure" },
  { icon: Heart, title: "Sustainably Sourced" },
  { icon: ShieldCheck, title: "No Additives" },
  { icon: Sparkles, title: "Nutrient Rich" },
  { icon: MapPin, title: "UK Based" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Hero */}
      <section className="bg-background overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 py-8 sm:py-12 lg:py-20 flex flex-col lg:flex-row items-center gap-8 lg:gap-16">

          {/* Hero Image — shown first on mobile for visual impact */}
          <motion.div
            className="w-full max-w-sm mx-auto lg:hidden"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl -z-10 scale-110" />
              <img
                src={heroImg}
                alt="OrgaEarth organic moringa powder"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-accent/15 text-accent-foreground text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-accent/30">
              Pure Nature. Everyday Wellness.
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground leading-tight mb-4">
              Nourish Your Body{" "}
              <span className="text-primary italic block sm:inline">Naturally</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Premium organic superfoods — Moringa, Turmeric, and Chia Seeds — sourced sustainably and delivered to your door across the UK.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <Link href="/products">
                <Button
                  size="lg"
                  className="rounded-full w-full sm:w-auto text-base sm:text-lg px-8 h-13 bg-primary hover:bg-primary/90 font-semibold shadow-md"
                  data-testid="button-hero-shop"
                >
                  Shop Superfoods
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full w-full sm:w-auto text-base sm:text-lg px-8 h-13 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
                  data-testid="button-hero-about"
                >
                  Our Story
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero image — desktop only (right side) */}
          <motion.div
            className="hidden lg:block flex-1 relative"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-square rounded-full bg-accent/10 absolute -inset-8 -z-10 blur-3xl" />
            <img
              src={heroImg}
              alt="OrgaEarth organic moringa powder in a wooden bowl with fresh leaves"
              className="w-full h-auto object-cover rounded-3xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-primary text-primary-foreground py-8 sm:py-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 sm:gap-6">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex flex-col items-center gap-2 text-center"
                >
                  <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <Icon size={20} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold leading-tight">{badge.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-12 sm:py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">Our Bestsellers</h2>
              <p className="text-base text-muted-foreground max-w-xl">
                Trusted by wellness enthusiasts across the UK — 100% organic, no additives.
              </p>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-primary font-semibold text-base hover:text-primary/80 transition-colors whitespace-nowrap"
              data-testid="link-view-all"
            >
              View All <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {products.slice(0, 3).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why OrgaEarth */}
      <section className="py-12 sm:py-16 lg:py-24 bg-muted/40">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-3">Why Choose OrgaEarth?</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 sm:mb-14 leading-relaxed">
            We believe everyone deserves access to pure, honest nutrition — at any age, for every lifestyle.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Leaf,
                title: "Certified Organic",
                desc: "Every ingredient is certified organic — no pesticides, no synthetic additives, no shortcuts.",
                iconClass: "bg-primary/10 text-primary",
              },
              {
                icon: Sparkles,
                title: "Easy to Use",
                desc: "Simple to add to smoothies, meals, or drinks. Clear instructions on every pack.",
                iconClass: "bg-accent/15 text-accent-foreground",
              },
              {
                icon: MapPin,
                title: "UK Friendly",
                desc: "Designed for UK customers, with fast delivery and local customer support.",
                iconClass: "bg-secondary/10 text-secondary",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card rounded-2xl p-6 sm:p-8 shadow-sm border border-card-border text-left"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${item.iconClass}`}>
                  <item.icon size={22} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 sm:py-14 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-3">Start Your Wellness Journey</h2>
          <p className="text-base sm:text-lg text-primary-foreground/80 mb-7 max-w-xl mx-auto leading-relaxed">
            Join thousands of UK customers who trust OrgaEarth for their daily nutrition.
          </p>
          <Link href="/products">
            <Button
              size="lg"
              className="rounded-full text-base sm:text-lg px-10 h-13 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-lg"
              data-testid="button-cta-shop"
            >
              Shop Now
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
}
