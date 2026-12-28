"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Services", href: "/services" },
  { name: "Industries", href: "/#industries" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || isMobileMenuOpen
          ? "py-4 bg-background/90 backdrop-blur-xl border-b border-border shadow-2xl"
          : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto max-w-6xl px-6 flex items-center justify-between">
        <Link
          href="/"
          className="z-50 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-base font-medium text-foreground/90 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/audit">
            <Button
              variant="outline"
              className="ml-2 rounded-full border-primary/40 text-primary hover:bg-primary hover:text-black font-semibold text-sm px-6 min-h-10 cursor-pointer"
            >
              Free Efficiency Audit
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={
            isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
          className="md:hidden z-50 text-foreground p-2"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="md:hidden border-t border-border bg-background px-6 py-7 flex flex-col gap-5"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xl font-serif font-bold text-foreground hover:text-primary transition-colors py-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/audit" onClick={() => setIsMobileMenuOpen(false)}>
            <Button
              size="lg"
              className="w-full mt-2 rounded-full min-h-12 text-base font-bold"
            >
              Free Efficiency Audit
            </Button>
          </Link>
        </nav>
      )}
    </header>
  );
}
