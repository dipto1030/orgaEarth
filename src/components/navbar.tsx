import { Link } from "wouter";
import { Search, ShoppingBag, User, Menu, X, Sun, Moon } from "lucide-react";
import { useCart } from "./cart-context";
import { useTheme } from "./theme-provider";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Shop All", href: "/products" },
    { label: "Moringa", href: "/products/moringa-leaf-powder" },
    { label: "Turmeric", href: "/products/turmeric-powder" },
    { label: "Chia Seeds", href: "/products/chia-seeds" },
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Announcement Banner */}
      <div className="bg-primary text-primary-foreground text-center py-2.5 text-sm font-semibold px-4">
        <span className="hidden sm:inline">20% off your first order &nbsp;|&nbsp; Free UK shipping over £30</span>
        <span className="sm:hidden">20% off first order · Free UK shipping £30+</span>
      </div>

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">

          {/* Mobile: Hamburger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground p-2 rounded-lg hover:bg-muted transition-colors -ml-1"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center lg:items-start flex-1 lg:flex-none" data-testid="link-home-logo">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight leading-none">
              <span className="text-primary">Orga</span>
              <span className="text-accent">Earth</span>
            </span>
            <span className="hidden sm:block text-[0.55rem] tracking-[0.18em] text-muted-foreground uppercase font-semibold mt-0.5">
              Pure · Natural · Sustainable
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-base font-semibold text-foreground/80 hover:text-primary transition-colors py-1 whitespace-nowrap"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              className="hidden lg:flex items-center justify-center text-foreground hover:text-primary transition-colors w-10 h-10 rounded-lg hover:bg-muted"
              aria-label="Search products"
              data-testid="button-search"
            >
              <Search size={20} />
            </button>
            <button
              className="hidden lg:flex items-center justify-center text-foreground hover:text-primary transition-colors w-10 h-10 rounded-lg hover:bg-muted"
              aria-label="My account"
              data-testid="button-account"
            >
              <User size={20} />
            </button>

            {/* Dark mode toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center text-foreground hover:text-accent transition-colors w-10 h-10 rounded-lg hover:bg-muted"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Cart */}
            <button
              className="relative flex items-center justify-center text-foreground hover:text-primary transition-colors w-10 h-10 rounded-lg hover:bg-muted"
              aria-label={`Shopping cart, ${totalItems} items`}
              data-testid="button-cart"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div
            className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto"
            data-testid="mobile-menu-container"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-5 py-4 text-lg font-semibold border-b border-border/60 hover:bg-muted hover:text-primary transition-colors flex items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`link-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-5 py-4 flex items-center gap-3">
                <Button
                  variant="outline"
                  className="flex-1 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground text-base h-12"
                  data-testid="button-mobile-login"
                >
                  Login / Register
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
