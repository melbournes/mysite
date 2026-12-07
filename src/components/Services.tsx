import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, SectionTag } from "./kit";

const services = [
  {
    n: "01",
    title: "веб-дизайн",
    desc: "интерфейсы, которые выглядят дорого — смелая типографика, чистая сетка, ноль лишнего.",
    tags: "ui/ux · лендинги · магазины",
  },
  {
    n: "02",
    title: "разработка",
    desc: "быстрые сборки на react с аккуратным моушеном: грузятся быстро, двигаются плавно.",
    tags: "react · framer motion · seo",
  },
  {
    n: "03",
    title: "брендинг",
    desc: "айдентика в чёрно-белом — логотипы, обложки и полные комплекты для соцсетей.",
    tags: "логотип · обложки · киты",
  },
  {
    n: "04",
    title: "discord",
    desc: "серверы, боты, магазины и полные сетапы — от комьюнити до готового магазина.",
    tags: "серверы · боты · магазины",
  },
  {
    n: "05",
    title: "моушн",
    desc: "анимация и микро-взаимодействия, которые делают продукт живым.",
    tags: "анимация · 3d · интерфейсы",
  },
  {
    n: "06",
    title: "скины minecraft",
    desc: "кастомные скины для майнкрафта любой сложности — от простых образов до детализированных hd.",
    tags: "java · bedrock · hd · кастом",
  },
  {
    n: "07",
    title: "рендеры minecraft",
    desc: "атмосферные рендеры персонажей, сцен и артов по майнкрафту — для аватарок, превью и оформления.",
    tags: "персонажи · сцены · аватарки · арты",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-paper px-6 py-24 text-ink scroll-mt-24 md:px-12 md:py-36">
      <SectionTag index="02" label="услуги" note="что мы делаем" className="text-ink/50" />

      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-2xl font-extrabold lowercase leading-tight tracking-tight sm:text-3xl md:text-5xl lg:text-6xl"
        >
          что мы делаем
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-xs text-ink/50"
        >
          ( наведи на строку — она инвертируется )
        </motion.span>
      </div>

      <div>
        {services.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            data-hover
            className="group border-t border-ink/15 last:border-b"
          >
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 px-2 py-7 transition-colors duration-500 group-hover:bg-ink group-hover:text-paper md:grid-cols-[64px_1.1fr_1fr_60px] md:px-4 md:py-9">
              <span className="font-mono text-xs opacity-40">{s.n}</span>
              <h3 className="font-display text-lg font-bold lowercase sm:text-xl md:text-3xl">{s.title}</h3>
              <div>
                <p className="text-sm leading-relaxed opacity-60 md:max-w-md">{s.desc}</p>
                <p className="mt-2 font-mono text-[11px] opacity-40">{s.tags}</p>
              </div>
              <ArrowUpRight
                className="hidden h-6 w-6 justify-self-end transition-transform duration-500 group-hover:rotate-45 md:block"
                strokeWidth={1.5}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
