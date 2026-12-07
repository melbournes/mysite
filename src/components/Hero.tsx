import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Asterisk } from "lucide-react";
import { EASE } from "./kit";

const title = "nx studio";

const stats = [
  { k: "проектов выпущено", v: "30+" },
  { k: "человек в команде", v: "02" },
  { k: "использовано цветов", v: "00" },
  { k: "статус", v: "онлайн" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="studio" className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0a0a0a_88%)]" />

      <motion.div
        style={{ y, opacity }}
        className="relative flex flex-1 flex-col justify-center px-6 pt-28 md:px-12"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-paper/50"
        >
          <span className="flex items-center gap-2">
            <Asterisk className="h-4 w-4" strokeWidth={1.5} />
            цифровая дизайн-студия
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(2.6rem,11.5vw,10rem)] font-extrabold lowercase leading-[1.02] tracking-tight">
          {title.split(" ").map((word, wi) => {
            const offset = title
              .split(" ")
              .slice(0, wi)
              .reduce((acc, w) => acc + w.length + 1, 0);
            return (
              <span key={wi} className="inline-block whitespace-nowrap">
                {word.split("").map((c, ci) => {
                  const i = offset + ci;
                  return (
                    <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                      <motion.span
                        className="inline-block will-change-transform"
                        initial={{ y: "115%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.9, delay: 0.35 + i * 0.045, ease: EASE }}
                      >
                        {c}
                      </motion.span>
                    </span>
                  );
                })}
                {wi < title.split(" ").length - 1 ? "\u00A0" : null}
              </span>
            );
          })}
        </h1>

        <div className="mt-10 flex items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
          >
            <p className="max-w-lg font-mono text-xs leading-relaxed text-paper/60 md:text-sm">
              — монохромные цифровые проекты.
              <br />
              дизайн, код, брендинг и discord-пространства в чёрно-белом.
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="mt-8 flex items-center gap-2 font-mono text-[11px] text-paper/50"
            >
              листай вниз
              <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: EASE }}
            className="relative hidden h-36 w-36 shrink-0 lg:block"
          >
            <div className="absolute inset-0 animate-rotate-slow">
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <defs>
                  <path
                    id="badge-circle"
                    d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                    fill="none"
                  />
                </defs>
                <text className="fill-paper/60 font-mono" style={{ fontSize: "8.5px", letterSpacing: "1.5px" }}>
                  <textPath href="#badge-circle">nx studio • дизайн и код • чёрное и белое •</textPath>
                </text>
              </svg>
            </div>
            <Asterisk className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-paper/80" strokeWidth={1} />
          </motion.div>
        </div>
      </motion.div>

      <div className="relative grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.k}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 + i * 0.1, duration: 0.6 }}
            className="border-r border-white/10 px-5 py-5 last:border-r-0 max-md:[&:nth-child(2)]:border-r-0 max-md:[&:nth-child(-n+2)]:border-b max-md:[&:nth-child(-n+2)]:border-white/10"
          >
            <p className="font-mono text-[10px] text-paper/40">{s.k}</p>
            <p className="mt-1 flex items-center gap-2 font-display text-base font-bold md:text-lg">
              {s.v}
              {s.v === "онлайн" && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              )}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
