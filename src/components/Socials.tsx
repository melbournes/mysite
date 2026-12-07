import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Megaphone, MessagesSquare, Send, ShoppingBag, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { EASE, SectionTag } from "./kit";

type Card = {
  icon: LucideIcon;
  label: string;
  value: string;
  hint: string;
  action: "copy" | "link";
  href?: string;
};

const cards: Card[] = [
  {
    icon: MessagesSquare,
    label: "discord — контакт 01",
    value: "m3lbournes",
    hint: "скопируй ник и напиши в личку",
    action: "copy",
  },
  {
    icon: MessagesSquare,
    label: "discord — контакт 02",
    value: "kvidekso",
    hint: "скопируй ник и напиши в личку",
    action: "copy",
  },
  {
    icon: Send,
    label: "telegram — бот магазина",
    value: "@nx_studio_shop_bot",
    hint: "заказ и оплата прямо в боте",
    action: "link",
    href: "https://t.me/nx_studio_shop_bot",
  },
  {
    icon: Megaphone,
    label: "telegram — канал",
    value: "t.me/nx_studio",
    hint: "работы, новости и розыгрыши",
    action: "link",
    href: "https://t.me/nx_studio",
  },
  {
    icon: Star,
    label: "telegram — отзывы",
    value: "t.me/nx_studio_otziv",
    hint: "отзывы наших клиентов",
    action: "link",
    href: "https://t.me/nx_studio_otziv",
  },
  {
    icon: ShoppingBag,
    label: "funpay — профиль",
    value: "x3gone",
    hint: "безопасные сделки на funpay",
    action: "link",
    href: "https://funpay.com/users/13520859/",
  },
  {
    icon: ShoppingBag,
    label: "funpay — профиль",
    value: "namraxx",
    hint: "безопасные сделки на funpay",
    action: "link",
    href: "https://funpay.com/users/16833392/",
  },
];

function copyToClipboard(value: string) {
  try {
    navigator.clipboard.writeText(value);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = value;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function ContactCard({ card, index }: { card: Card; index: number }) {
  const [copied, setCopied] = useState(false);
  const Icon = card.icon;

  const handleCopy = () => {
    copyToClipboard(card.value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const inner = (
    <>
      <div className="flex items-center gap-5 md:gap-6">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-ink/15 transition-colors duration-500 group-hover:border-paper/25 md:h-14 md:w-14">
          <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] opacity-50">{card.label}</p>
          <p className="mt-1 break-all font-display text-base font-bold lowercase sm:text-lg md:text-2xl">
            {card.value}
          </p>
          <p className="mt-1.5 font-mono text-[10px] opacity-40 md:text-[11px]">{card.hint}</p>
        </div>
      </div>

      {card.action === "link" ? (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 transition-colors duration-500 group-hover:border-paper/25 md:h-12 md:w-12">
          <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
        </span>
      ) : (
        <button
          onClick={(e) => {
            e.preventDefault();
            handleCopy();
          }}
          className={`flex shrink-0 items-center gap-2 border px-3 py-3 font-mono text-[11px] transition-colors duration-300 md:px-4 ${
            copied
              ? "border-ink bg-ink text-paper group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
              : "border-ink/15 group-hover:border-paper/25"
          }`}
        >
          {copied ? <Check className="h-4 w-4" strokeWidth={1.5} /> : <Copy className="h-4 w-4" strokeWidth={1.5} />}
          <span className="hidden sm:inline">{copied ? "скопировано" : "копировать"}</span>
        </button>
      )}
    </>
  );

  const cls =
    "group flex items-center justify-between gap-4 border border-ink/15 p-6 transition-colors duration-500 hover:bg-ink hover:text-paper md:p-8";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: EASE }}
    >
      {card.action === "link" && card.href ? (
        <a href={card.href} target="_blank" rel="noreferrer" data-hover className={cls}>
          {inner}
        </a>
      ) : (
        <div data-hover className={cls}>
          {inner}
        </div>
      )}
    </motion.div>
  );
}

export default function Socials() {
  return (
    <section id="socials" className="relative bg-paper px-6 py-24 text-ink scroll-mt-24 md:px-12 md:py-36">
      <SectionTag index="04" label="контакты" note="пишите — отвечаем быстро" className="text-ink/50" />

      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="font-display text-2xl font-extrabold lowercase leading-tight tracking-tight sm:text-3xl md:text-5xl lg:text-6xl"
        >
          давайте обсудим
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 font-mono text-xs text-ink/50"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink" />
          </span>
          свободны для новых проектов
        </motion.span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((card, i) => (
          <ContactCard key={card.value} card={card} index={i} />
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-10 font-mono text-xs text-ink/50"
      >
        ( чтобы заказать — пишите боту, стучитесь в discord или на funpay. отвечаем в течение суток )
      </motion.p>
    </section>
  );
}
