import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Clock, EASE } from "./kit";

const links = [
  { label: "студия", href: "#studio" },
  { label: "манифест", href: "#manifesto" },
  { label: "услуги", href: "#services" },
  { label: "работы", href: "#work" },
  { label: "контакты", href: "#socials" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference">
        <div className="flex items-center justify-between px-6 py-5 text-white md:px-12">
          <a
            href="#studio"
            onClick={() => setOpen(false)}
            className="font-display text-sm font-bold lowercase tracking-tight md:text-base"
          >
            nx studio<span className="align-super text-[0.55em]">®</span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-xs md:flex lg:gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="transition-opacity duration-300 hover:opacity-40"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 font-mono text-xs md:flex">
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              открыты для заказов
            </span>
            <Clock />
          </div>

          <button onClick={() => setOpen(true)} aria-label="открыть меню" className="md:hidden">
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-paper"
          >
            <div className="absolute inset-0 bg-grid" />

            <div className="relative flex items-center justify-between px-6 py-5">
              <span className="font-display text-sm font-bold lowercase tracking-tight">
                nx studio<span className="align-super text-[0.55em]">®</span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="закрыть меню">
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="relative flex flex-1 flex-col justify-center gap-1 px-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
                  className="flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-bold lowercase sm:text-3xl"
                >
                  {l.label}
                  <ArrowUpRight className="h-6 w-6 shrink-0" strokeWidth={1.5} />
                </motion.a>
              ))}
            </nav>

            <div className="relative flex flex-col gap-2 border-t border-white/10 px-8 py-6 font-mono text-[11px] text-white/50">
              <span>discord — m3lbournes / kvidekso</span>
              <a href="https://t.me/nx_studio_shop_bot" target="_blank" rel="noreferrer" className="hover:text-white">
                бот — @nx_studio_shop_bot
              </a>
              <a href="https://t.me/nx_studio" target="_blank" rel="noreferrer" className="hover:text-white">
                канал — t.me/nx_studio
              </a>
              <a href="https://t.me/nx_studio_otziv" target="_blank" rel="noreferrer" className="hover:text-white">
                отзывы — t.me/nx_studio_otziv
              </a>
              <a href="https://funpay.com/users/13520859/" target="_blank" rel="noreferrer" className="hover:text-white">
                funpay — x3gone
              </a>
              <a href="https://funpay.com/users/16833392/" target="_blank" rel="noreferrer" className="hover:text-white">
                funpay — namraxx
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
