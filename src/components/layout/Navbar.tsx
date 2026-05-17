"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { path: "#hero", label: "Beranda" },
  { path: "#about", label: "Tentang" },
  { path: "#projects", label: "Proyek" },
  { path: "#skills", label: "Keahlian" },
  { path: "#contact", label: "Kontak" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("#hero");

  // Simple scroll spy to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.path.substring(1));
      let current = "#hero";
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the section is near the top of the viewport
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = `#${section}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-transparent">
      <div className="mx-auto max-w-7xl flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#hero" className="flex items-center space-x-2 group">
          <span className="text-2xl font-bold tracking-tighter text-foreground">
            Portfolio<span className="text-primary">.</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1 bg-foreground text-background px-4 py-2 rounded-full shadow-lg">
          {navItems.map((item) => {
            const isActive = activeSection === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setActiveSection(item.path)}
                className={cn(
                  "relative px-4 py-2 text-sm font-semibold transition-all duration-200 rounded-full text-white",
                  isActive ? "text-background!" : "text-background/75 "
                )}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-primary rounded-full -z-10 shadow-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            );
          })}
          <div className="ml-2 pl-4 border-l border-background/30">
            <ThemeToggle />
          </div>
        </nav>
        <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button className="text-muted hover:text-foreground transition-colors">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </button>
        </div>
      </div>
    </header>
  );
}
