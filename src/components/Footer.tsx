import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Clock, EASE } from "./kit";

const menu = [
  { label: "студия", href: "#studio" },
  { label: "манифест", href: "#manifesto" },
  { label: "услуги", href: "#services" },
  { label: "работы", href: "#work" },
  { label: "контакты", href: "#socials" },
];

const socials = [
  { label: "discord — m3lbournes", href: null },
  { label: "discord — kvidekso", href: null },
  { label: "бот — @nx_studio_shop_bot", href: "https://t.me/nx_studio_shop_bot" },
  { label: "канал — t.me/nx_studio", href: "https://t.me/nx_studio" },
  { label: "отзывы — t.me/nx_studio_otziv", href: "https://t.me/nx_studio_otziv" },
  { label: "funpay — x3gone", href: "https://funpay.com/users/13520859/" },
  { label: "funpay — namraxx", href: "https://funpay.com/users/16833392/" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink px-6 pt-16 text-paper md:px-12">
      <div className="grid gap-12 pb-16 md:grid-cols-4">
        <div>
          <p className="font-display text-sm font-bold lowercase tracking-tight">
            nx studio<span className="align-super text-[0.55em]">®</span>
          </p>
          <p className="mt-3 font-mono text-[11px] leading-relaxed text-paper/50">
            монохромная цифровая студия.
            <br />
            только чёрный и белый.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] text-paper/40">( меню )</p>
          <ul className="mt-4 space-y-2">
            {menu.map((m) => (
              <li key={m.href}>
                <a href={m.href} className="font-mono text-xs text-paper/70 transition-colors hover:text-paper">
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] text-paper/40">( соцсети )</p>
          <ul className="mt-4 space-y-2">
            {socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-paper/70 transition-colors hover:text-paper"
                  >
                    {s.label}
                  </a>
                ) : (
                  <span className="font-mono text-xs text-paper/70">{s.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="md:text-right">
            <p className="font-mono text-[11px] text-paper/40">( местное время )</p>
            <Clock className="mt-2 block text-sm" />
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="наверх"
            className="flex h-11 w-11 items-center justify-center border border-white/15 transition-colors duration-300 hover:bg-paper hover:text-ink"
          >
            <ArrowUp className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
        className="select-none text-center"
        data-hover
      >
        <p className="footer-giant font-display text-[13vw] font-extrabold lowercase leading-[0.9] tracking-tight">
          nx studio
        </p>
      </motion.div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-[10px] text-paper/40">
        <span>© 2025 nx studio — все права в нижнем регистре</span>
        <span className="hidden md:block">только чёрный и белый</span>
        <span>сделано без единого цвета</span>
      </div>
    </footer>
  );
}
