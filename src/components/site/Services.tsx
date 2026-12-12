import { useRef, useState } from "react";
import Icon from "@/components/ui/icon";
import SectionHead from "./SectionHead";
import { PRICE, type PricePart, type PriceRow } from "./priceData";

function Duration({ text }: { text: string | null }) {
  if (!text) return null;
  return (
    <span className="inline-flex shrink-0 items-center self-start gap-1.5 whitespace-nowrap border border-frame px-2.5 py-1 text-xs text-primary">
      <Icon name="Clock" size={12} />
      {text}
    </span>
  );
}

function PriceTable({ rows }: { rows: PriceRow[] }) {
  return (
    <div className="divide-y divide-frame border border-frame text-[15px]">
      {rows.map((r, i) =>
        r.group ? (
          <div key={i} className="bg-secondary px-3 py-2.5 font-semibold sm:px-4">
            {r.group}
          </div>
        ) : (
          <div
            key={i}
            className="flex items-baseline justify-between gap-3 px-3 py-2.5 transition-colors hover:bg-secondary/60 sm:px-4 sm:py-3"
          >
            <span className="min-w-0 leading-snug">{r.name}</span>
            <span className="max-w-[48%] shrink-0 text-right font-semibold leading-snug text-primary">{r.price}</span>
          </div>
        ),
      )}
    </div>
  );
}

function PhotoFrame({ src, alt, large = false }: { src?: string; alt: string; large?: boolean }) {
  return (
    <div className={`aspect-square shrink-0 border border-frame bg-secondary p-1.5 ${large ? "w-32 sm:w-40 md:w-48" : "w-20 sm:w-24 md:w-28"}`}>
      <div className="flex h-full w-full items-center justify-center overflow-hidden border border-border/80 bg-white">
        {src ? (
          <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain p-1" />
        ) : (
          <Icon name="Image" size={22} className="text-taupe" />
        )}
      </div>
    </div>
  );
}

function Parts({ parts, withPhotos = false }: { parts: PricePart[]; withPhotos?: boolean }) {
  return (
    <div className="space-y-4">
      {parts.map((p, i) => {
        switch (p.type) {
          case "service":
            return (
              <article key={i} className="border border-border bg-card p-3.5 sm:p-5 md:p-6">
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    {withPhotos && <PhotoFrame src={p.photo} alt={p.title ?? ""} />}
                    <div className="min-w-0">
                    <h4 className="font-head text-lg font-normal leading-snug sm:text-xl">{p.title}</h4>
                    {p.desc && <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>}
                    </div>
                  </div>
                  <Duration text={p.duration} />
                </div>
                <Parts parts={p.parts} />
              </article>
            );
          case "table":
            return <PriceTable key={i} rows={p.rows} />;
          case "single":
            return (
              <div key={i} className="flex items-baseline justify-between gap-3 border border-frame bg-background px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="min-w-0 leading-snug">{p.label}</span>
                <strong className="max-w-[55%] shrink-0 text-right font-semibold leading-snug text-primary">{p.price}</strong>
              </div>
            );
          case "subtitle":
            return (
              <h4 key={i} className="pt-3 text-center font-head text-xl font-normal">
                {p.text}
              </h4>
            );
          case "note":
            return (
              <p key={i} className="text-center text-sm text-muted-foreground">
                {p.text}
              </p>
            );
          case "result":
            return (
              <div key={i} className="border-l-2 border-primary bg-secondary px-4 py-3.5 sm:px-5 sm:py-4">
                <strong className="block font-semibold">{p.title}</strong>
                <span className="mt-1 block text-sm text-muted-foreground">{p.text}</span>
              </div>
            );
          case "list":
            return (
              <ul key={i} className="grid gap-2 sm:grid-cols-2">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2 border border-frame bg-card px-3 py-2.5 text-[15px] sm:gap-2.5 sm:px-4 sm:py-3">
                    <Icon name="Dot" size={20} className="shrink-0 text-primary" />
                    {it}
                  </li>
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const cat = PRICE[active];

  const select = (i: number) => {
    setActive(i);
    const el = panelRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="services" className="section-dash py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead
          eyebrow="Процедуры и стоимость"
          title="Услуги / Прайс-лист"
          intro="Подбор процедуры и объёма воздействия проводится индивидуально после консультации со специалистом."
        />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Category list */}
          <nav className="min-w-0 lg:sticky lg:top-24 lg:self-start" aria-label="Разделы прайс-листа">
            <div className="scroll-thick -mx-6 flex gap-2 overflow-x-auto px-6 pb-4 lg:mx-0 lg:block lg:space-y-px lg:overflow-visible lg:border lg:border-frame lg:bg-card/60 lg:p-2 lg:pb-2">
              {PRICE.map((c, i) => (
                <button
                  key={c.num}
                  type="button"
                  onClick={() => select(i)}
                  className={`flex shrink-0 items-baseline gap-3 border px-3.5 py-2.5 text-left text-sm transition-colors lg:w-full lg:border-transparent ${
                    i === active
                      ? "border-primary bg-primary text-primary-foreground lg:border-primary"
                      : "border-frame bg-card text-foreground hover:bg-secondary lg:bg-transparent"
                  }`}
                >
                  <span className={`font-head text-xs ${i === active ? "text-primary-foreground/70" : "text-primary"}`}>
                    {c.num}
                  </span>
                  <span className="whitespace-nowrap lg:whitespace-normal">{c.title}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* Active category */}
          <div ref={panelRef} className="min-w-0 scroll-mt-24">
            <div
              key={active}
              className="-mx-2 border border-frame bg-card/40 p-3 animate-in sm:mx-0 sm:p-5 fade-in slide-in-from-bottom-2 duration-500 md:p-8"
            >
              <div className="mx-auto mb-5 max-w-[760px] text-center sm:mb-7">
                {cat.photo && (
                  <div className="mb-5 flex justify-center">
                    <PhotoFrame src={cat.photo} alt={cat.title ?? ""} large />
                  </div>
                )}
                <span className="eyebrow">
                  {cat.num} / {cat.kind}
                </span>
                <h3 className="mt-2 font-head text-[clamp(26px,3vw,34px)] font-normal leading-tight">{cat.title}</h3>
                {cat.desc && <p className="mx-auto mt-3 max-w-[720px] text-[15px] leading-[1.8] text-muted-foreground">{cat.desc}</p>}
                {cat.duration && (
                  <div className="mt-4">
                    <Duration text={cat.duration} />
                  </div>
                )}
              </div>
              <Parts parts={cat.parts} withPhotos={cat.title === "Аппаратная косметология"} />

              <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  disabled={active === 0}
                  onClick={() => select(active - 1)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                >
                  <Icon name="ArrowLeft" size={16} /> Назад
                </button>
                <span className="text-xs text-muted-foreground">
                  {active + 1} из {PRICE.length}
                </span>
                <button
                  type="button"
                  disabled={active === PRICE.length - 1}
                  onClick={() => select(active + 1)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
                >
                  Далее <Icon name="ArrowRight" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[780px] text-center text-sm text-muted-foreground">
          Информация о процедурах и стоимости представлена для ознакомления. Возможность проведения процедуры, показания и
          противопоказания определяются специалистом на индивидуальной консультации.
        </p>
        <div className="mx-auto mt-8 flex max-w-[780px] flex-col items-center gap-5 border-y border-taupe px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-head text-xl">Не уверены, какая процедура подойдёт именно вам?</p>
          <a href="#booking" className="btn-idol shrink-0">
            Записаться на консультацию
          </a>
        </div>
      </div>
    </section>
  );
}