import { Github, Linkedin, Twitter, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = [
  { href: "#hero", label: "Bosh sahifa" },
  { href: "#about", label: "Men haqimda" },
  { href: "#services", label: "Xizmatlar" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Aloqa" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "Github" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-muted/30 border-t border-border" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Shoh Universe
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Kreativ g'oyalarni raqamli tajribaga aylantiramiz. Professional web dasturlash 
              va dizayn xizmatlari.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Tezkor havolalar
            </h4>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left"
                  data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wide">
              Ijtimoiy tarmoqlar
            </h4>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  variant="outline"
                  size="icon"
                  asChild
                  data-testid={`button-social-${social.label.toLowerCase()}`}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Email:{" "}
              <a
                href="mailto:shohjahon@shohuniverse.uz"
                className="hover:text-foreground transition-colors"
              >
                shohjahon@shohuniverse.uz
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © 2024 Shoh Universe. Barcha huquqlar himoyalangan.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Heart className="w-4 h-4 text-primary fill-primary" />
              bilan yaratildi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
