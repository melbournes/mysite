import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Clock({ prefix = "", className = "" }: { prefix?: string; className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = (n: number) => String(n).padStart(2, "0");

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {prefix}
      {now ? `${fmt(now.getHours())}:${fmt(now.getMinutes())}:${fmt(now.getSeconds())}` : "00:00:00"}
    </span>
  );
}

const wordVariants: Variants = {
  hidden: { opacity: 0.08, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function RevealWords({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.p
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      variants={{ visible: { transition: { staggerChildren: 0.028, delayChildren: delay } } }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span key={`${word}-${i}`} variants={wordVariants} className="inline-block will-change-transform">
          {word}
          {"\u00A0"}
        </motion.span>
      ))}
    </motion.p>
  );
}

export function SectionTag({
  index,
  label,
  note,
  className = "text-paper/40",
}: {
  index: string;
  label: string;
  note?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`mb-10 flex items-center justify-between font-mono text-xs md:mb-14 ${className}`}
    >
      <span className="lowercase">
        ( {index} — {label} )
      </span>
      {note ? <span className="hidden sm:block">{note}</span> : null}
    </motion.div>
  );
}
