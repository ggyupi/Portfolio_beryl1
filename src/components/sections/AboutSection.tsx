import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { GraduationCap } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/10 rounded-tl-[100px] rounded-br-[100px] px-8 my-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        <div className="order-2 lg:order-1">
          <FadeIn>
            <div className="aspect-square bg-secondary rounded-tl-[120px] rounded-br-[120px] rounded-tr-3xl rounded-bl-3xl flex items-center justify-center p-12 shadow-xl border-4 border-background">
              <p className="text-3xl lg:text-4xl text-background font-bold text-center leading-relaxed">
                "Mempersiapkan kemungkinan terburuk bukan pesimis, itu bentuk menghargai kenyataan."
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <StaggerContainer>
            <StaggerItem>
              <p className="text-primary font-bold tracking-widest uppercase mb-2">Latar Belakang</p>
              <h2 className="text-5xl font-black tracking-tighter text-foreground mb-8">Tentang Saya.</h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-lg text-muted leading-relaxed">
                Saya merupakan mahasiswa Teknik Informatika di Politeknik Negeri Malang yang memiliki minat dan
                fokus dalam pengembangan frontend website. Memiliki pemahaman dasar mengenai UI/UX Design, saya
                terbiasa merancang antarmuka yang responsif, modern, dan mudah digunakan. Saya juga memiliki kemampuan
                dalam menggunakan teknologi pengembangan web seperti Next.js, Tailwind CSS, dan PostgreSQL untuk
                membangun aplikasi yang fungsional serta efisien. Dengan semangat belajar yang tinggi, saya terus
                mengembangkan keterampilan teknis maupun kreativitas dalam menciptakan pengalaman pengguna yang baik.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-lg text-muted leading-relaxed mt-4">
                Saya selalu antusias dengan teknologi baru, tetapi saya juga pragmatis dalam memilih alat yang tepat untuk pekerjaan yang ada. Saat ini, saya berfokus pada ekosistem TypeScript (React, Next.js, Node).
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16">
        <FadeIn>
          <div className="bg-background/50 rounded-2xl p-8 border border-border/50 shadow-sm">
            <h3 className="text-2xl font-bold tracking-tight mb-8 flex items-center gap-3">
              <GraduationCap className="text-primary w-7 h-7" /> Riwayat Pendidikan
            </h3>
            <div className="flex flex-col gap-8">
              {/* SMAN 1 Pakel */}
              <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-primary before:rounded-full after:absolute after:left-[5px] after:top-5 after:w-[2px] after:h-[120%] after:bg-border/50 last:after:hidden">
                <h4 className="font-bold text-foreground text-xl">SMAN 1 Pakel</h4>
                <p className="text-secondary font-semibold mt-1">MIPA (Matematika dan Ilmu Pengetahuan Alam)</p>
                <p className="text-sm font-bold text-primary mt-2">2020 - 2023</p>
              </div>
              {/* Politeknik Negeri Malang */}
              <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-3 before:h-3 before:bg-primary before:rounded-full after:absolute after:left-[5px] after:top-5 after:w-[2px] after:h-[120%] after:bg-border/50 last:after:hidden">
                <h4 className="font-bold text-foreground text-xl">Politeknik Negeri Malang</h4>
                <p className="text-secondary font-semibold mt-1">D4 - Teknik Informatika</p>
                <p className="text-sm font-bold text-primary mt-2">2023 - Sekarang</p>
                <p className="text-base text-muted mt-3 leading-relaxed">
                  Fokus pada pengembangan perangkat lunak, terutama antarmuka web (Frontend) dan perancangan UI/UX. Aktif mengikuti perkembangan teknologi terbaru.
                </p>
              </div>

            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
