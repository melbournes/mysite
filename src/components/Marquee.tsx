import { Asterisk } from "lucide-react";

const items = [
  "веб-дизайн",
  "разработка",
  "брендинг",
  "discord-сетапы",
  "моушн",
  "интернет-магазины",
  "ui / ux",
  "боты",
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-ink/10 bg-paper py-4 text-ink">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-6 pr-6 font-display text-sm font-bold lowercase md:text-lg"
              >
                {item}
                <Asterisk className="h-5 w-5" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
