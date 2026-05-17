import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-muted/20 rounded-tr-[120px] rounded-bl-[120px] px-8 my-20">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <FadeIn>
          <div className="flex flex-col items-center text-center">
            <p className="text-primary font-bold tracking-widest uppercase mb-4">Katalog</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground">
              Proyek Pilihan
            </h2>
          </div>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <SpotlightCard className="h-full group hover:-translate-y-2 transition-all duration-500 overflow-hidden bg-background shadow-lg border border-border/50 rounded-[30px]" spotlightColor="rgba(253, 191, 15, 0.15)">
                <div className="p-0 h-full flex flex-col">
                  <div className="aspect-[4/3] bg-secondary/10 relative overflow-hidden flex items-center justify-center border-b-4 border-secondary/20">
                    {project.image ? (
                      <Image 
                        src={project.image} 
                        alt={project.title} 
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-700" 
                      />
                    ) : (
                      <div className="text-7xl group-hover:scale-125 transition-transform duration-700 drop-shadow-xl">✨</div>
                    )}
                  </div>
                  <div className="p-8 flex flex-col gap-6 flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-3xl font-bold tracking-tight">{project.title}</h3>
                      {project.link && (
                        <Link href={project.link} target="_blank">
                          <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors shadow-sm relative z-10">
                            <ArrowUpRight className="h-6 w-6" />
                          </div>
                        </Link>
                      )}
                    </div>
                    <p className="text-muted text-lg leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto pt-4 relative z-10">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/20 hover:bg-secondary/40 text-foreground font-semibold px-4 py-1.5 rounded-full shadow-sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
