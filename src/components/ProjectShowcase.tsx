"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { featuredProjects } from "@/data/resume-data";

export default function ProjectShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient-cyan font-mono">
            &gt; Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neural-cyan to-neural-purple mb-12 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className="group p-6 rounded-2xl bg-neural-card/50 border border-neural-border card-hover flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="px-3 py-1 text-xs font-mono rounded-full border"
                  style={{
                    color: project.domainColor,
                    borderColor: `${project.domainColor}40`,
                    backgroundColor: `${project.domainColor}10`,
                  }}
                >
                  {project.domain}
                </span>
                <svg
                  className="w-5 h-5 text-gray-600 group-hover:text-neural-cyan transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-neural-cyan transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-gray-500 font-mono mb-3">
                {project.client}
              </p>
              <p className="text-sm text-gray-400 mb-4 flex-grow">
                {project.description}
              </p>

              <div
                className="p-3 rounded-lg mb-4 border"
                style={{
                  borderColor: `${project.domainColor}20`,
                  backgroundColor: `${project.domainColor}08`,
                }}
              >
                <p className="text-xs font-mono" style={{ color: project.domainColor }}>
                  ⚡ {project.impact}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 text-xs rounded bg-neural-surface border border-neural-border text-gray-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
