import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/icons";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 flex flex-col items-center gap-16 min-h-[80vh] justify-center">
      <FadeIn className="w-full flex flex-col items-center text-center">
        <p className="text-primary font-bold tracking-widest uppercase mb-4">Interaksi</p>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground">
          Mari Terhubung
        </h2>
        <p className="mt-8 text-muted max-w-2xl text-xl mx-auto leading-relaxed font-medium">
          Saat ini saya terbuka untuk peluang baru. Jangan ragu untuk menghubungi saya guna mendiskusikan pengembangan web, optimasi performa, maupun kolaborasi lainnya.
        </p>
      </FadeIn>

      <div className="w-full max-w-4xl px-4 mt-8">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <StaggerItem>
            <Link href="mailto:beryl32451@gmail.com">
              <Card className="hover:border-primary/50 transition-all duration-500 group cursor-pointer border-none bg-secondary/10 hover:bg-secondary/20 shadow-md hover:shadow-xl hover:-translate-y-2">
                <CardContent className="p-10 flex flex-col items-center justify-center gap-6 text-center h-full">
                  <div className="h-20 w-20 rounded-full bg-background flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors duration-500 shadow-sm border-4 border-transparent group-hover:border-background/50">
                    <Mail className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-xl tracking-wide">Email</h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </StaggerItem>

          <StaggerItem>
            <Link href="https://github.com/ggyupi" target="_blank">
              <Card className="hover:border-primary/50 transition-all duration-500 group cursor-pointer border-none bg-secondary/10 hover:bg-secondary/20 shadow-md hover:shadow-xl hover:-translate-y-2">
                <CardContent className="p-10 flex flex-col items-center justify-center gap-6 text-center h-full">
                  <div className="h-20 w-20 rounded-full bg-background flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors duration-500 shadow-sm border-4 border-transparent group-hover:border-background/50">
                    <Github className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-xl tracking-wide">GitHub</h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </StaggerItem>

          <StaggerItem>
            <Link href="https://linkedin.com/in/beryl-mubarok-0650a440b/" target="_blank">
              <Card className="hover:border-primary/50 transition-all duration-500 group cursor-pointer border-none bg-secondary/10 hover:bg-secondary/20 shadow-md hover:shadow-xl hover:-translate-y-2">
                <CardContent className="p-10 flex flex-col items-center justify-center gap-6 text-center h-full">
                  <div className="h-20 w-20 rounded-full bg-background flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors duration-500 shadow-sm border-4 border-transparent group-hover:border-background/50">
                    <Linkedin className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-xl tracking-wide">LinkedIn</h3>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
