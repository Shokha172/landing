import { ArrowRight, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToPortfolio = () => {
    const element = document.querySelector("#portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 md:px-6 overflow-hidden"
      data-testid="section-hero"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 -z-10" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto w-full text-center space-y-8 py-20 md:py-0">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted/50 backdrop-blur-sm rounded-full text-sm font-medium text-muted-foreground border border-border/50 animate-fade-in">
          <Code2 className="w-4 h-4 text-primary" />
          <span>Professional Web Dasturlash va Dizayn</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-fade-in-up">
          <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
            Kreativ g'oyalarni
          </span>
          <br />
          <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            raqamli tajribaga
          </span>
          <br />
          <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
            aylantiramiz
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          Salom! Men Shohjahon - zamonaviy web texnologiyalar va dizayn bo'yicha mutaxassis. 
          Sizning biznesingiz uchun professional va innovatsion raqamli yechimlar yarataman.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <Button
            size="lg"
            onClick={scrollToContact}
            className="group min-h-12 px-8 text-base font-semibold"
            data-testid="button-contact-cta"
          >
            Aloqa qiling
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToPortfolio}
            className="min-h-12 px-8 text-base font-semibold"
            data-testid="button-portfolio-cta"
          >
            Portfolioni ko'rish
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto animate-fade-in-up delay-500">
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-primary" data-testid="stat-experience">5+</div>
            <div className="text-sm text-muted-foreground">Yillik tajriba</div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl md:text-4xl font-bold text-primary" data-testid="stat-projects">100+</div>
            <div className="text-sm text-muted-foreground">Muvaffaqiyatli loyihalar</div>
          </div>
          <div className="space-y-1 col-span-2 md:col-span-1">
            <div className="text-3xl md:text-4xl font-bold text-primary" data-testid="stat-clients">50+</div>
            <div className="text-sm text-muted-foreground">Mamnun mijozlar</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .delay-700 {
          animation-delay: 0.7s;
        }
      `}</style>
    </section>
  );
}
