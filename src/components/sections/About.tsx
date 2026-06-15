"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Sparkles } from "lucide-react";
import type { AboutData } from "@/lib/types";

export function About({ about }: { about: AboutData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: `${about.years_experience}+`, label: "Years Experience" },
    { value: `${about.projects_count}+`, label: "Projects Shipped" },
    { value: `${about.clients_count}+`, label: "Happy Clients" },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px flex-1 max-w-[60px] bg-primary" />
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            About Me
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold mb-6 leading-tight"
            >
              Passionate about building{" "}
              <span className="gradient-text">great products</span>
            </motion.h2>

            <div className="space-y-4">
              {about.bio.split("\n\n").map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="text-muted-foreground leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-2 mt-6 text-sm text-muted-foreground"
            >
              <MapPin className="h-4 w-4 text-primary" />
              {about.location}
              <span className="mx-2">·</span>
              <Sparkles className="h-4 w-4 text-primary" />
              {about.availability}
            </motion.div>
          </div>

          {/* Right: stats + card */}
          <div className="space-y-6">
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass rounded-2xl p-5 text-center"
                >
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--pink) 0%, var(--purple) 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Decorative card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass rounded-2xl p-6 relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background:
                    "linear-gradient(135deg, var(--pink) 0%, var(--purple) 100%)",
                }}
              />
              <div className="relative">
                <div className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
                  Currently working with
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Framer Motion"].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
