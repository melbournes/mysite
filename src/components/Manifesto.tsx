import { motion } from "framer-motion";
import { Asterisk } from "lucide-react";
import { EASE, RevealWords, SectionTag } from "./kit";

export default function Manifesto() {
  return (
    <section id="manifesto" className="relative overflow-hidden px-6 py-24 scroll-mt-24 md:px-12 md:py-36">
      <Asterisk
        className="absolute -right-12 top-8 h-44 w-44 animate-rotate-slow text-paper/[0.04]"
        strokeWidth={0.5}
      />

      <SectionTag index="01" label="манифест" note="кто мы такие" />

      <RevealWords
        className="max-w-6xl font-display text-xl font-semibold lowercase leading-[1.25] sm:text-2xl md:text-4xl md:leading-[1.2]"
        text="мы — nx studio, небольшая команда дизайнеров и разработчиков, которые уверены: чёрного и белого достаточно. без шаблонов. без шума. без случайных цветов. только чистая, смелая и точная работа, которая говорит сама за себя."
      />

      <div className="mt-14 flex flex-col items-end">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          className="max-w-sm text-right font-mono text-xs leading-relaxed text-paper/50 md:text-sm"
        >
          дизайн — это не украшение, а общение.
          <br />
          мы убираем всё, что не работает.
        </motion.p>
      </div>
    </section>
  );
}
