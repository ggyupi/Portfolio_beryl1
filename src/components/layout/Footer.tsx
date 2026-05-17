import Link from "next/link";
import { Mail } from "lucide-react";
import { Github, Linkedin } from "@/components/ui/icons";

export default function Footer() {
  return (
    <footer className="border-t border-border/20 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between h-24">
        <p className="text-sm text-muted font-mono">
          &copy; {new Date().getFullYear()} Beryl Mubarok. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="https://github.com/ggyupi" target="_blank" className="text-muted hover:text-primary transition-colors hover:drop-shadow-[0_0_5px_var(--primary)]">
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link href="https://linkedin.com/in/beryl-mubarok-0650a440b/" target="_blank" className="text-muted hover:text-primary transition-colors hover:drop-shadow-[0_0_5px_var(--primary)]">
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <a href="mailto:beryl32451@gmail.com" className="text-muted hover:text-primary transition-colors hover:drop-shadow-[0_0_5px_var(--primary)]">
            <Mail className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
