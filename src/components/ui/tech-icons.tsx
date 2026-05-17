"use client";

import {
  Server,
  Database,
  Code2,
  Container,
  Globe,
  Zap,
  Shield,
  Cloud,
  Activity,
  Network,
  Layers,
  Cpu,
  FileCode2,
  GitBranch,
  Box,
  Braces,
  MonitorCog,
  Workflow,
  Lock,
  type LucideIcon,
} from "lucide-react";

interface TechConfig {
  icon: LucideIcon;
  color: string;      // text color class
  bg: string;         // background color class
  border: string;     // border color class
}

const techMap: Record<string, TechConfig> = {
  "Node.js":      { icon: Server,     color: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/30" },
  "Redis":        { icon: Zap,        color: "text-red-400",    bg: "bg-red-400/10",    border: "border-red-400/30" },
  "TypeScript":   { icon: Code2,      color: "text-blue-400",   bg: "bg-blue-400/10",   border: "border-blue-400/30" },
  "Docker":       { icon: Container,  color: "text-sky-400",    bg: "bg-sky-400/10",    border: "border-sky-400/30" },
  "React":        { icon: Activity,   color: "text-cyan-400",   bg: "bg-cyan-400/10",   border: "border-cyan-400/30" },
  "Three.js":     { icon: Cpu,        color: "text-white",      bg: "bg-white/10",      border: "border-white/20" },
  "WebSockets":   { icon: Network,    color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
  "Tailwind CSS": { icon: Layers,     color: "text-teal-400",   bg: "bg-teal-400/10",   border: "border-teal-400/30" },
  "Go":           { icon: GitBranch,  color: "text-cyan-300",   bg: "bg-cyan-300/10",   border: "border-cyan-300/30" },
  "PostgreSQL":   { icon: Database,   color: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-400/30" },
  "Next.js":      { icon: Globe,      color: "text-white",      bg: "bg-white/10",      border: "border-white/20" },
  "JavaScript":   { icon: Braces,     color: "text-yellow-300", bg: "bg-yellow-300/10", border: "border-yellow-300/30" },
  "Python":       { icon: FileCode2,  color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
  "AWS":          { icon: Cloud,      color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/30" },
  "MongoDB":      { icon: Database,   color: "text-green-500",  bg: "bg-green-500/10",  border: "border-green-500/30" },
  "Kubernetes":   { icon: Workflow,   color: "text-blue-500",   bg: "bg-blue-500/10",   border: "border-blue-500/30" },
  "GraphQL":      { icon: Network,    color: "text-pink-400",   bg: "bg-pink-400/10",   border: "border-pink-400/30" },
  "Microservices":{ icon: Box,        color: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/30" },
  "System Design":{ icon: MonitorCog, color: "text-primary",    bg: "bg-primary/10",    border: "border-primary/30" },
  "Security":     { icon: Lock,       color: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/30" },
  "Kafka":        { icon: Network,    color: "text-orange-300", bg: "bg-orange-300/10", border: "border-orange-300/30" },
  "WebGL":        { icon: Cpu,        color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/30" },
};

const defaultConfig: TechConfig = {
  icon: Code2,
  color: "text-muted",
  bg: "bg-muted/10",
  border: "border-border/50",
};

interface TechIconProps {
  tech: string;
  size?: number;
}

export function TechIcon({ tech, size = 20 }: TechIconProps) {
  const config = techMap[tech] ?? defaultConfig;
  const Icon = config.icon;
  const iconSize = Math.round(size * 0.65);

  return (
    <div
      className={`relative flex items-center justify-center rounded-lg border ${config.bg} ${config.border} transition-all duration-200 hover:scale-110 hover:shadow-sm`}
      style={{ width: size + 12, height: size + 12 }}
      title={tech}
    >
      <Icon size={iconSize} className={config.color} strokeWidth={1.5} />
    </div>
  );
}

interface TechStackProps {
  techs: string[];
  size?: number;
  showLabel?: boolean;
}

export function TechStack({ techs, size = 20, showLabel = false }: TechStackProps) {
  return (
    <div className="flex flex-wrap items-start gap-3">
      {techs.map((tech) => (
        <div key={tech} className="flex flex-col items-center gap-1">
          <TechIcon tech={tech} size={size} />
          {showLabel && (
            <span className="text-[10px] font-mono text-muted text-center leading-none max-w-[48px] truncate">
              {tech}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export function TechBadge({ tech }: { tech: string }) {
  const config = techMap[tech] ?? defaultConfig;
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-mono ${config.bg} ${config.border} ${config.color}`}
    >
      <Icon size={12} strokeWidth={1.5} />
      {tech}
    </span>
  );
}
