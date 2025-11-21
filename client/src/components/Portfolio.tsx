import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "E-commerce Platformasi",
    description:
      "To'liq funksional online do'kon - mahsulotlar katalogi, savatcha, to'lov tizimi va admin panel bilan.",
    image: "bg-gradient-to-br from-blue-500/20 to-purple-500/20",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    category: "Web Dasturlash",
  },
  {
    title: "Mobil Bank Ilovasi",
    description:
      "Zamonaviy mobil banking ilovasining UI/UX dizayni va prototipining yaratilishi.",
    image: "bg-gradient-to-br from-green-500/20 to-teal-500/20",
    tags: ["UI/UX", "Figma", "React Native", "Design System"],
    category: "Mobil va Dizayn",
  },
  {
    title: "Ta'lim Platformasi",
    description:
      "Online o'quv kurslari uchun zamonaviy platforma - video darslar, testlar va sertifikatlar bilan.",
    image: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
    tags: ["Next.js", "TypeScript", "Tailwind", "AWS"],
    category: "Web Dasturlash",
  },
  {
    title: "Brend Identifikatsiyasi",
    description:
      "Startup kompaniya uchun to'liq brend identifikatsiyasi - logo, rang palitrasi va dizayn tizimi.",
    image: "bg-gradient-to-br from-pink-500/20 to-rose-500/20",
    tags: ["Branding", "Logo Dizayn", "Adobe XD", "Illustrator"],
    category: "Dizayn",
  },
  {
    title: "CRM Tizimi",
    description:
      "Mijozlar bilan ishlash uchun professional CRM tizimi - boshqaruv paneli va analitika bilan.",
    image: "bg-gradient-to-br from-indigo-500/20 to-blue-500/20",
    tags: ["Vue.js", "Express", "MongoDB", "Chart.js"],
    category: "Web Dasturlash",
  },
  {
    title: "Fitness Tracker App",
    description:
      "Jismoniy mashqlarni kuzatish va salomatlik monitoringi uchun mobil ilova.",
    image: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
    tags: ["Flutter", "Firebase", "Health API", "Charts"],
    category: "Mobil",
  },
];

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6 bg-muted/30"
      data-testid="section-portfolio"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Portfolio
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary/60 rounded-full mx-auto" />
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Men ustida ishlagan ba'zi loyihalarim. Har biri o'ziga xos texnologiyalar 
            va yechimlar bilan yaratilgan.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate transition-all duration-300 hover:-translate-y-2 group"
              data-testid={`card-project-${index}`}
            >
              {/* Project Image/Placeholder */}
              <div
                className={`aspect-video ${project.image} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="gap-2"
                    data-testid={`button-view-project-${index}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Ko'rish
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="gap-2"
                    data-testid={`button-github-project-${index}`}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </Button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-semibold line-clamp-1">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Category Badge */}
                <Badge variant="secondary" className="text-xs">
                  {project.category}
                </Badge>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
                      data-testid={`tag-${index}-${tagIndex}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
