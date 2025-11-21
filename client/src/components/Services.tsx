import { Code, Palette, Smartphone, Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Code,
    title: "Web Dasturlash",
    description:
      "React, TypeScript, Node.js va zamonaviy texnologiyalar yordamida yuqori sifatli, miqyoslanuvchi web ilovalar yaratish.",
    features: ["Responsive dizayn", "SEO optimizatsiya", "Tez yuklash"],
  },
  {
    icon: Palette,
    title: "UI/UX Dizayn",
    description:
      "Foydalanuvchilar uchun qulay, zamonaviy va jozibador interfeys va tajriba yaratish. Har bir element diqqat bilan mo'ljallangan.",
    features: ["Brend identifikatsiya", "Prototyping", "Foydalanuvchi tadqiqoti"],
  },
  {
    icon: Smartphone,
    title: "Mobil Ilovalar",
    description:
      "iOS va Android uchun zamonaviy, tez va qulay mobil ilovalar ishlab chiqish. Cross-platform yechimlar.",
    features: ["Native performance", "Push notifications", "Offline rejim"],
  },
  {
    icon: Lightbulb,
    title: "Konsalting",
    description:
      "Texnologik maslahat, arxitektura rejalashtirish va biznesingiz uchun eng to'g'ri raqamli strategiya ishlab chiqish.",
    features: ["Texnik audit", "Strategiya", "Texnologiya tanlash"],
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6"
      data-testid="section-services"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Xizmatlar
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary/60 rounded-full mx-auto" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Men sizning loyihangizni hayotga tatbiq etish uchun keng ko'lamli professional 
            xizmatlar taklif qilaman
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-6 hover-elevate transition-all duration-300 hover:-translate-y-2 group"
              data-testid={`card-service-${index}`}
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 pt-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
