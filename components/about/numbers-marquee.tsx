"use client";

import { motion } from "framer-motion";
import type { AboutStat } from "@/lib/types/strapi";

// Approved Mazarini Inc. figures. Shown wherever a page has no stats in Strapi,
// so never add revenue, headcount, square footage, or location counts here.
const DEFAULT_STATS: AboutStat[] = [
  { id: 1, value: "2018", suffix: null, label: "Founded", description: null },
  { id: 2, value: "75%+", suffix: null, label: "Year-over-year growth", description: null },
  { id: 3, value: "4", suffix: null, label: "Union trade affiliations", description: null },
  { id: 4, value: "100%", suffix: null, label: "Woman-owned", description: null },
];

interface NumbersMarqueeProps {
  title?: string;
  stats?: AboutStat[];
}

export function NumbersMarquee({
  title = "By the Numbers",
  stats = DEFAULT_STATS,
}: NumbersMarqueeProps): React.ReactElement {
  const source = stats.length > 0 ? stats : DEFAULT_STATS;
  const items = [...source, ...source, ...source];

  return (
    <section className="bg-neutral-950 font-serif text-white pt-30 pb-60 overflow-hidden">
      <p className="text-center text-3xl md:text-4xl font-semibold mb-25 tracking-wide">
        {title}
      </p>

      <div className="flex">
        <motion.div
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex flex-none">
          {items.map((stat, i) => (
            <div
              key={i}
              className="flex flex-none items-center gap-12 px-12">
              {/* Stat block */}
              <div className="flex flex-col items-start gap-1">
                <span className="text-4xl md:text-5xl font-bold text-primary leading-none whitespace-nowrap">
                  {stat.value}{stat.suffix}
                </span>
                <span className="text-sm font-semibold uppercase tracking-widest text-white whitespace-pre-line leading-snug">
                  {stat.label}
                </span>
              </div>

              {/* Divider */}
              <div className="w-px h-16 bg-white/20 flex-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
