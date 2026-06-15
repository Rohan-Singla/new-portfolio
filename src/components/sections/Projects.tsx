"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/types";

const PROJECT_GRADIENTS = [
  "from-pink-500/20 to-purple-600/20",
  "from-purple-600/20 to-blue-500/20",
  "from-blue-500/20 to-pink-500/20",
  "from-orange-500/20 to-pink-500/20",
];

export function Projects({ projects }: { projects: Project[] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-bold mb-12"
        >
          Things I've <span className="gradient-text">built</span>
        </motion.h2>

        {/* Featured projects */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} inView={inView} gradient={PROJECT_GRADIENTS[i % PROJECT_GRADIENTS.length]} />
          ))}
        </div>

        {/* Other projects */}
        {rest.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4">
            {rest.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={featured.length + i}
                inView={inView}
                gradient={PROJECT_GRADIENTS[(featured.length + i) % PROJECT_GRADIENTS.length]}
                compact
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  inView,
  gradient,
  compact = false,
}: {
  project: Project;
  index: number;
  inView: boolean;
  gradient: string;
  compact?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
      className="group glass rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300"
      style={{ boxShadow: "0 0 0 0 var(--pink-glow)" }}
      whileHover={{ y: -4, boxShadow: "0 20px 60px var(--pink-glow)" }}
    >
      {/* Gradient header */}
      <div className={`relative h-36 bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "linear-gradient(135deg, var(--pink-glow), var(--purple)/10)" }}
        />
        <span className="text-4xl font-black text-foreground/10 select-none group-hover:scale-110 transition-transform duration-300">
          {project.title.slice(0, 2).toUpperCase()}
        </span>
        {project.featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold bg-primary/90 text-primary-foreground">
            <Star className="h-3 w-3" />
            Featured
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        {!compact && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {project.description}
          </p>
        )}
        {compact && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-3 line-clamp-2">
            {project.description}
          </p>
        )}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech_stack.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border-primary/20 hover:bg-primary/20"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
