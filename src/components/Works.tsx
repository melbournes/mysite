import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, SectionTag } from "./kit";

export default function Works() {
  return (
    <section id="work" className="relative px-6 py-24 scroll-mt-24 md:px-12 md:py-36">
      <SectionTag index="03" label="работы" />

      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-2xl font-extrabold lowercase leading-tight tracking-tight sm:text-3xl md:text-5xl lg:text-6xl"
        >
          наши работы
        </motion.h2>
      </div>

      <motion.a
        href="https://t.me/nx_studio"
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-8% 0px" }}
        transition={{ duration: 0.7, ease: EASE }}
        data-hover
        className="group flex items-center justify-between gap-6 border border-white/10 p-8 transition-colors duration-500 hover:bg-paper hover:text-ink md:p-12"
      >
        <div>
          <p className="font-mono text-xs text-paper/50 transition-colors duration-500 group-hover:text-ink/50">
            ( примеры товаров )
          </p>
          <p className="mt-4 font-display text-xl font-bold lowercase leading-snug md:text-3xl">
            примеры наших товаров и работ — в telegram-канале
          </p>
          <p className="mt-4 font-mono text-xs text-paper/60 transition-colors duration-500 group-hover:text-ink/60">
            t.me/nx_studio →
          </p>
        </div>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-ink/20 md:h-14 md:w-14">
          <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
        </span>
      </motion.a>
    </section>
  );
}
