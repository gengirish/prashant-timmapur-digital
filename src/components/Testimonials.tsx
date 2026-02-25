"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { testimonials } from "@/data/resume-data";

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient-cyan font-mono">
            &gt; Testimonials
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neural-cyan to-neural-purple mb-12 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="p-6 rounded-2xl bg-neural-card/50 border border-neural-border card-hover relative"
            >
              <div className="absolute -top-3 left-6 text-5xl text-neural-cyan/20 font-serif">
                &ldquo;
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 mt-4 text-sm italic">
                {testimonial.text}
              </p>

              <div className="border-t border-neural-border pt-4">
                <p className="font-semibold text-white text-sm">
                  {testimonial.author}
                </p>
                <p className="text-xs text-neural-cyan font-mono">
                  {testimonial.relationship}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
