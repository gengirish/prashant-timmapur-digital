"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { experience } from "@/data/resume-data";

export default function ExperienceTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient-cyan font-mono">
            &gt; Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neural-cyan to-neural-purple mb-12 rounded-full" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neural-cyan via-neural-purple to-neural-pink" />

          {experience.map((exp, i) => {
            const isExpanded = expandedIndex === i;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={exp.period}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className={`relative mb-12 md:w-1/2 ${
                  isLeft ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
                } pl-16 md:pl-0`}
              >
                <div
                  className="absolute left-6 md:left-auto top-6 w-4 h-4 rounded-full border-2 z-10"
                  style={{
                    borderColor: exp.domainColor,
                    backgroundColor: `${exp.domainColor}40`,
                    ...(isLeft
                      ? { right: undefined, left: 24 }
                      : { right: undefined, left: 24 }),
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{
                      backgroundColor: `${exp.domainColor}20`,
                    }}
                  />
                </div>

                <div
                  className="hidden md:block absolute top-6 w-4 h-4 rounded-full border-2 z-10"
                  style={{
                    borderColor: exp.domainColor,
                    backgroundColor: `${exp.domainColor}40`,
                    ...(isLeft
                      ? { right: "-8px" }
                      : { left: "-8px" }),
                  }}
                />

                <div
                  className="p-6 rounded-2xl bg-neural-card/50 border border-neural-border card-hover cursor-pointer"
                  onClick={() => setExpandedIndex(isExpanded ? null : i)}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="px-2 py-0.5 text-xs font-mono rounded-full border"
                      style={{
                        color: exp.domainColor,
                        borderColor: `${exp.domainColor}40`,
                        backgroundColor: `${exp.domainColor}10`,
                      }}
                    >
                      EPOCH {exp.epoch}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">
                      {exp.phase}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.title}
                  </h3>
                  <p className="text-sm font-mono mb-1" style={{ color: exp.domainColor }}>
                    {exp.company}
                  </p>
                  <p className="text-xs text-gray-500 font-mono mb-3">
                    {exp.period}
                  </p>

                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Accuracy</span>
                        <span className="font-mono">{exp.accuracy}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-neural-border overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${exp.accuracy}%` } : {}}
                          transition={{ duration: 1.2, delay: 0.5 + i * 0.2 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: exp.domainColor }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                      loss: {exp.loss.toFixed(2)}
                    </div>
                  </div>

                  <p className="text-sm text-gray-400 mb-4">
                    {exp.description}
                  </p>

                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <div className="mb-4">
                        <h4 className="text-xs font-mono text-gray-500 mb-2 uppercase tracking-wider">
                          Key Highlights
                        </h4>
                        <ul className="space-y-2">
                          {exp.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-sm text-gray-300">
                              <span style={{ color: exp.domainColor }} className="mt-1">▸</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 text-xs rounded border bg-neural-surface"
                            style={{
                              borderColor: `${exp.domainColor}30`,
                              color: `${exp.domainColor}`,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <div className="mt-3 text-xs text-gray-500 font-mono text-center">
                    {isExpanded ? "▲ collapse" : "▼ expand details"}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
