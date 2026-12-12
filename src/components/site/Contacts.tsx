import Icon from "@/components/ui/icon";
import SectionHead from "./SectionHead";
import { INSTAGRAM, TELEGRAM, WHATSAPP } from "./data";

const LINKS = [
  { href: TELEGRAM, icon: "Send", label: "Telegram · @eeeveliinaa" },
  { href: "tel:+79284558220", icon: "Phone", label: "+7 (928) 455-82-20" },
  { href: "tel:+79180042205", icon: "Phone", label: "+7 (918) 004-22-05" },
  { href: WHATSAPP, icon: "MessageCircle", label: "WhatsApp" },
  { href: INSTAGRAM, icon: "Instagram", label: "Instagram" },
];

export default function Contacts() {
  return (
    <section id="contacts" className="py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead eyebrow="Контакты" title="Связаться с нами" />
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-2.5">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border border-frame bg-card/60 px-5 py-4 transition-colors hover:border-primary hover:bg-secondary"
              >
                <Icon name={l.icon} size={18} className="text-primary" />
                <span className="flex-1">{l.label}</span>
                <Icon name="ArrowUpRight" size={16} className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 border border-frame bg-secondary p-7 text-[15px] leading-relaxed">
              <p>
                <strong className="font-semibold">График работы:</strong> по предварительной записи
              </p>
              <p>
                <strong className="font-semibold">Телефоны:</strong>{" "}
                <a href="tel:+79284558220" className="underline-offset-4 hover:underline">
                  +7 (928) 455-82-20
                </a>{" "}
                ·{" "}
                <a href="tel:+79180042205" className="underline-offset-4 hover:underline">
                  +7 (918) 004-22-05
                </a>
              </p>
              <p>
                <strong className="font-semibold">Филиал Сочи:</strong> Виноградная, 20А
              </p>
              <p>
                <strong className="font-semibold">Филиал Дагомыс:</strong> ЖК «Аллея парк», Батумское шоссе, 28А
              </p>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary underline-offset-4 hover:underline">
                Подробнее — в Direct <Icon name="ArrowRight" size={14} />
              </a>
            </div>
            <div className="min-h-[260px] overflow-hidden border border-frame bg-secondary">
              <iframe
                title="Филиалы Idol face на карте"
                src="https://yandex.ru/map-widget/v1/?text=%D0%A1%D0%BE%D1%87%D0%B8%2C%20%D0%92%D0%B8%D0%BD%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%D0%BD%D0%B0%D1%8F%2C%2020%D0%90&z=15"
                className="h-full min-h-[260px] w-full grayscale-[60%]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
