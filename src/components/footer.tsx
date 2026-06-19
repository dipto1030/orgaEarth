import { Link } from "wouter";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState, type FormEvent } from "react";

export function Footer() {
  const { toast } = useToast();
  const [isSubscribing, setIsSubscribing] = useState(false);

  async function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("newsletter-email") as string;

    if (!email) return;

    setIsSubscribing(true);
    try {
      // Placeholder for real API call.
      // Replace with: await fetch("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
      console.log("[Newsletter] Subscribed:", email);
      toast({
        title: "Subscribed!",
        description: "Thanks for signing up. Check your inbox for a welcome email.",
      });
      form.reset();
    } catch (error) {
      console.error("[Newsletter] Subscription failed:", error);
      toast({
        title: "Subscription failed",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubscribing(false);
    }
  }
  return (
    <footer className="bg-primary text-primary-foreground pt-12 sm:pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Main grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-14">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col">
            <div className="mb-4">
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Orga<span className="text-accent">Earth</span>
              </span>
              <p className="text-[0.6rem] tracking-[0.18em] text-white/70 uppercase font-semibold mt-0.5">
                Pure · Natural · Sustainable
              </p>
            </div>
            <p className="text-primary-foreground/75 text-sm leading-relaxed mb-5 max-w-xs">
              Premium UK wellness brand for health-conscious consumers. Rooted in nature, committed to quality and sustainability.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Instagram" data-testid="link-social-instagram">
                <Instagram size={17} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Facebook" data-testid="link-social-facebook">
                <Facebook size={17} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Twitter / X" data-testid="link-social-twitter">
                <Twitter size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Shop All", href: "/products" },
                { label: "About Us", href: "/about" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-primary-foreground/75 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-base font-semibold mb-4 text-accent">Customer Care</h4>
            <ul className="space-y-3 text-sm">
              {["Shipping & Returns", "FAQ", "Track Order", "Wholesale"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/75 hover:text-white transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <h4 className="font-serif text-base font-semibold mb-3 text-accent">Newsletter</h4>
            <p className="text-primary-foreground/75 text-sm mb-4 leading-relaxed">
              Subscribe for special offers, free giveaways, and wellness tips.
            </p>
            <form className="flex flex-col sm:flex-row lg:flex-col gap-3" onSubmit={handleNewsletterSubmit}>
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={15} />
                <Input
                  type="email"
                  name="newsletter-email"
                  placeholder="Your email address"
                  className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-full h-11 text-sm"
                  required
                  aria-label="Email for newsletter"
                />
              </div>
              <Button
                type="submit"
                disabled={isSubscribing}
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11 px-6 text-sm whitespace-nowrap"
              >
                {isSubscribing ? "Subscribing…" : "Subscribe"}
              </Button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/55">
          <p>© 2026 OrgaEarth by TS Global Trading Ltd · All rights reserved</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
