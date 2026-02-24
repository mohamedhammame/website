import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Accueil" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Projets" },
    { href: "/about", label: "À Propos" },
    { href: "/reviews", label: "Avis" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-foreground font-bold text-lg">GE</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">GNS-ELEC</h1>
              <p className="text-xs text-muted-foreground">Électricien Rabat</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => window.location.href = 'tel:+212663708108'}>
              <Phone className="w-4 h-4" />
              Appeler
            </Button>
            <Link href="/quote">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground gap-2">
                Devis
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-card rounded-lg transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-card rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <div className="flex gap-2 px-4 pt-2">
              <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => window.location.href = 'tel:+212663708108'}>
                <Phone className="w-4 h-4" />
                Appeler
              </Button>
              <Link href="/quote" className="flex-1">
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  Devis
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
