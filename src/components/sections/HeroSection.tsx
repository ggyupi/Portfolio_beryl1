"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SplitText } from "@/components/reactbits/SplitText";
import { TiltedCard } from "@/components/reactbits/TiltedCard";


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.15 },
  }),
};

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-[90vh] flex items-center pt-10 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full h-full">
        {/* Left side vertical text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hidden lg:flex flex-col justify-between h-[60vh] col-span-1 border-r border-border/50 py-12 items-center"
        >
          <p className="[writing-mode:vertical-lr] rotate-180 text-sm tracking-widest text-muted uppercase font-bold">
            Created by Beryl
          </p>
          <div className="w-px h-24 bg-border/50 my-4" />
          <p className="[writing-mode:vertical-lr] rotate-180 text-sm tracking-widest text-muted uppercase font-bold">
            Frontend Dev.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="lg:col-span-6 flex flex-col gap-6 relative z-10 pl-0 lg:pl-8">
          {/* Badge */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="text-primary font-bold tracking-widest uppercase mb-4"
          >
            Portfolio
          </motion.p>

          {/* Name — already has its own animation */}
          <SplitText
            text={"BERYL\nFUNKY\nMUBAROK"}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase text-foreground leading-[0.85]"
            delay={0.3}
          />

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={5}
            className="text-xl text-muted mt-8 max-w-lg leading-relaxed"
          >
            Mahasiswa Teknik Informatika yang berfokus pada pengembangan frontend dan perancangan UI/UX yang responsif, modern, dan intuitif.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/assets/CV_Beryl.pdf" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="rounded-full gap-2 text-lg px-8 border-2">
                Curriculum Vitae
              </Button>
            </Link>
            <Link href="#contact">
              <Button size="lg" className="rounded-full gap-2 text-lg px-8">
                Mari Berdiskusi <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Right image card — TiltedCard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="lg:col-span-5 flex items-center justify-center mt-12 lg:mt-0"
        >
          <TiltedCard
            imageSrc="/assets/Beryl.jpg"
            altText="Beryl - Frontend Developer"
            captionText="Beryl Mubarok"
            containerHeight="600px"
            containerWidth="100%"
            imageHeight="600px"
            imageWidth="100%"
            scaleOnHover={1.04}
            rotateAmplitude={10}
            showTooltip={true}
            showMobileWarning={false}
            className="rounded-tl-[120px] rounded-br-[120px] rounded-tr-3xl rounded-bl-3xl shadow-xl border-8 border-foreground/60"
          />
        </motion.div>
      </div>
    </section>
  );
}

