import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  SiHtml5, SiCss, SiJavascript, SiBootstrap, SiTailwindcss, SiNextdotjs,
  SiFlutter, SiDart,
  SiMysql, SiFirebase, SiSupabase
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";

const skillCategories = [
  {
    title: "WEB DEVELOPMENT",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Next.js", icon: SiNextdotjs },
    ],
  },
  {
    title: "MOBILE DEVELOPMENT",
    skills: [
      { name: "Flutter", icon: SiFlutter },
      { name: "Dart", icon: SiDart },
    ],
  },
  {
    title: "DATABASE",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "SQL Server", icon: DiMsqlServer },
      { name: "Firebase", icon: SiFirebase },
      { name: "Supabase", icon: SiSupabase },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 min-h-screen flex flex-col justify-center">
      <div className="flex flex-col items-center gap-12 pb-16">
        <FadeIn className="w-full flex flex-col items-center text-center">
          <p className="text-primary font-bold tracking-widest uppercase mb-4">Kemampuan</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground">
            Keahlian Sistem
          </h2>
          <p className="mt-6 text-muted max-w-2xl text-lg mx-auto">
            Gambaran umum dari stack teknologi dan kemampuan yang saya gunakan dalam pengembangan perangkat lunak.
          </p>
          <div className="h-px w-full max-w-3xl bg-border/50 mt-10" />
        </FadeIn>

        <div className="w-full max-w-6xl mx-auto px-4 mt-8">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <StaggerItem key={category.title}>
                <Card className="h-full bg-accent/20 border-2 border-accent hover:border-primary/50 transition-colors duration-500">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold tracking-wide text-foreground text-center">
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap justify-center gap-3">
                      {category.skills.map((skill) => (
                        <Badge 
                          key={skill.name} 
                          variant="outline" 
                          className="px-4 py-2 text-sm font-semibold rounded-full bg-background border-border shadow-sm hover:scale-105 hover:border-primary hover:text-primary transition-all duration-300 flex items-center gap-2"
                        >
                          <skill.icon className="w-4 h-4" />
                          {skill.name}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
