import { Link, useLocation } from "wouter";
import { Home, ShoppingBag, Newspaper, Phone, Info } from "lucide-react";

export function MobileBottomNav() {
  const [location] = useLocation();

  const links = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/products", icon: ShoppingBag },
    { label: "Blog", href: "/blog", icon: Newspaper },
    { label: "About", href: "/about", icon: Info },
    { label: "Contact", href: "/contact", icon: Phone },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t-2 border-border z-50 shadow-lg">
      <nav className="flex justify-around items-center h-20 px-1" aria-label="Mobile bottom navigation">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;

          return (
            <Link
              key={link.label}
              href={link.href}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={link.label}
              aria-current={isActive ? "page" : undefined}
              data-testid={`mobile-bottom-nav-${link.label.toLowerCase()}`}
            >
              <Icon
                size={24}
                className={isActive ? "fill-primary/15" : ""}
                strokeWidth={isActive ? 2.5 : 1.75}
              />
              <span className="text-[11px] font-semibold">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
