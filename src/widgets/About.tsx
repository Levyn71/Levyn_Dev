/**
 * @module About
 * @description About section with bio, profile card and quick stats
 * @performance In-view reveal animations, static data computed once
 */

import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, SectionHeading, Badge } from '@/shared/ui';
import { portfolioData } from '@/shared/config';
import { useInView } from '@/shared/hooks';

const STATS = [
  { value: '2+', label: 'Years Experience' },
  { value: '15+', label: 'Projects Completed' },
  { value: '5+', label: 'Happy Clients' },
];

// Highest-proficiency skills, surfaced as a quick "core stack" preview.
const CORE_STACK = [...portfolioData.skills].sort((a, b) => b.level - a.level).slice(0, 6);

export const About: React.FC = () => {
  const { ref, isInView } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="about" className="relative overflow-hidden px-4 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          title="About Me"
          subtitle="Software developer building reliable, high-performance web applications from API to interface"
          index={1}
        />

        <div ref={ref} className="grid items-start gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Bio */}
          <div className="lg:col-span-7">
            <div className="space-y-5 md:space-y-6">
              {portfolioData.bio.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="text-base leading-relaxed text-muted md:text-lg"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Focus areas */}
            <div className="mt-10 md:mt-12">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                What I Do
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {portfolioData.focusAreas.map((area, index) => (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                    className="rounded-xl border border-border bg-surface/40 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-accent-1/30"
                  >
                    <h4 className="font-display text-base font-semibold text-content">
                      {area.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{area.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <GlassCard glow hover className="p-6 md:p-8">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-5">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-border bg-void">
                    <span className="font-display text-4xl font-bold text-content">L</span>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-semibold text-content">
                  {portfolioData.name}
                </h3>
                <p className="mt-1.5 max-w-[16rem] font-mono text-sm leading-relaxed text-muted">
                  {portfolioData.role}
                </p>

                <div className="my-6 h-px w-full bg-border" />

                <div className="w-full">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                    Core Stack
                  </span>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {CORE_STACK.map((skill) => (
                      <Badge key={skill.name} variant="outline" size="sm">
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-surface/40 backdrop-blur-sm md:mt-16"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-6 text-center md:px-4 md:py-8">
              <div className="font-display text-3xl font-bold text-content md:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-muted md:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
