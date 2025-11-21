import { Award, Target, Lightbulb, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const highlights = [
  {
    icon: Award,
    title: "Tajriba",
    description: "5+ yillik professional dasturlash va dizayn tajribasi",
  },
  {
    icon: Target,
    title: "Maqsad",
    description: "Har bir loyihani eng yuqori sifat bilan bajarish",
  },
  {
    icon: Lightbulb,
    title: "Kreativlik",
    description: "Innovatsion va zamonaviy yechimlar yaratish",
  },
  {
    icon: Users,
    title: "Mijozlar",
    description: "50+ dan ortiq mamnun mijozlar va hamkorlar",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6 bg-muted/30"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image/Visual */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 p-1">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-6xl font-bold text-primary-foreground">
                      SH
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">Shohjahon</h3>
                      <p className="text-muted-foreground">Full-Stack Developer & UI/UX Designer</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                Men haqimda
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary/60 rounded-full" />
            </div>

            <div className="space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p>
                Assalomu alaykum! Men Shohjahon - professional web dasturchi va UI/UX dizayner. 
                5 yildan ortiq tajriba bilan zamonaviy web texnologiyalar va dizayn sohasida faoliyat yuritaman.
              </p>
              <p>
                Men har bir loyihaga kreativ yondashuv va professional ko'nikmalarimni qo'llashga intilamanMijozlarimning biznes maqsadlariga erishishda yordam berish mening asosiy vazifam.
              </p>
              <p>
                React, TypeScript, Node.js, va zamonaviy dizayn tizimlaridan foydalanib, foydalanuvchilar uchun qulay 
                va vizual jihatdan jozibador raqamli yechimlar yarataman.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <Card
                  key={index}
                  className="p-4 hover-elevate transition-all duration-300 hover:-translate-y-1"
                  data-testid={`card-highlight-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="font-semibold text-sm">{item.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
