import { motion } from "framer-motion";
import heroImg from "@/assets/images/moringa.png";

const values = [
  {
    title: "Pure",
    color: "text-primary",
    desc: "No fillers, no binders, no artificial anything. Just single-ingredient superfoods in their most natural form.",
  },
  {
    title: "Natural",
    color: "text-secondary",
    desc: "Grown in rich soil and dried gently to preserve maximum nutritional value — exactly as nature intended.",
  },
  {
    title: "Sustainable",
    color: "text-primary",
    desc: "Ethically sourced with deep respect for the farmers, communities, and the planet we all share.",
  },
];

export default function About() {
  return (
    <div className="bg-background min-h-screen">

      {/* Hero */}
      <div className="container mx-auto px-4 lg:px-8 py-10 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center mb-14 sm:mb-20">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-5 leading-tight">
              Rooted in Nature,{" "}
              <span className="text-secondary italic">Backed by Trust</span>
            </h1>
            <div className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                OrgaEarth was born out of a simple belief: the best medicine comes from the earth. As a UK-based wellness brand, we are dedicated to sourcing the purest, most nutrient-dense superfoods from around the world and bringing them to your daily routine.
              </p>
              <p>
                We partner directly with sustainable farms to ensure that every powder and seed we sell is free from additives, preservatives, and artificial processing. Our commitment is to quality, transparency, and your vibrant health.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg">
              <img
                src={heroImg}
                alt="OrgaEarth natural ingredients"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Promise card — below image on mobile, absolute on desktop */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-card p-5 rounded-2xl shadow-xl border border-card-border max-w-xs">
              <p className="font-serif font-bold text-lg text-primary mb-1">Our Promise</p>
              <p className="text-sm text-muted-foreground leading-relaxed">To never compromise on purity. 100% natural, always.</p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary/5 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-16 max-w-4xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-8 sm:mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center">
            {values.map((v, i) => (
              <div key={i}>
                <h3 className={`font-serif text-xl sm:text-2xl font-semibold mb-3 ${v.color}`}>{v.title}</h3>
                <p className="text-muted-foreground text-base leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 sm:mt-20 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-4">A Family-Owned UK Business</h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
            OrgaEarth is owned and operated by TS Global Trading Ltd, a UK-registered company with a passion for bringing world-class natural nutrition to British families. We are committed to UK labelling standards, transparent ingredients, and exceptional customer care.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {[
              { num: "3", label: "Premium Products" },
              { num: "100%", label: "Organic Certified" },
              { num: "UK", label: "Based & Delivered" },
              { num: "0", label: "Additives, Ever" },
            ].map((stat, i) => (
              <div key={i} className="bg-card rounded-2xl p-5 border border-card-border shadow-sm">
                <p className="font-serif text-3xl font-bold text-primary mb-1">{stat.num}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

    </div>
  );
}
