import Icon from "@/components/ui/icon";
import SectionHead from "./SectionHead";

const BRANDS = ["Juliette Armand", "Skin Synergy"];

export default function Brands() {
  return (
    <section id="brands" className="section-dash bg-secondary/50 py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead
          eyebrow="Косметика"
          title="Профессиональный домашний уход"
          intro="В клинике представлены профессиональные линии косметики для домашнего ухода. Специалисты помогут сориентироваться в ассортименте и подобрать средства с учётом индивидуальных потребностей кожи."
        />
        <div className="mx-auto grid max-w-[900px] gap-6 md:grid-cols-2">
          {BRANDS.map((b) => (
            <article
              key={b}
              className="group border border-frame bg-background p-2.5 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="flex h-full flex-col items-center border border-border px-8 py-12 text-center">
                <Icon name="Sparkles" size={22} className="text-primary transition-transform duration-500 group-hover:rotate-12" />
                <p className="mt-5 font-head text-3xl">{b}</p>
                <span className="my-5 h-px w-12 bg-taupe" />
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  Профессиональная косметическая линия для домашнего ухода. Информация о конкретных средствах и
                  ассортименте будет дополнена.
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          Наличие конкретных продуктов и рекомендации по применению уточняйте у специалиста.
        </p>
      </div>
    </section>
  );
}
