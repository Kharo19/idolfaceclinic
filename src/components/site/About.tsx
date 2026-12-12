import Icon from "@/components/ui/icon";
import SectionHead from "./SectionHead";

const CDN = "https://cdn.poehali.dev/projects/d6212309-a679-4151-b4bd-b37ef081737f/bucket";

const TEAM = [
  { name: "Милена", photo: `${CDN}/b63204f8-39a1-4f6c-b81b-fa66ea69ce3c.webp`, role: "Ведущий специалист", years: "11 лет опыта" },
  { name: "Мальвина", photo: `${CDN}/a4e1b162-4477-44e4-a064-8421b3d9d069.webp`, role: "Специалист эстетической косметологии", years: "5 лет опыта" },
  { name: "Кристина", photo: `${CDN}/a2963c50-dd1f-4caa-b453-2e0449ed3480.webp`, role: "Специалист эстетической косметологии", years: "5 лет опыта" },
];

const EDUCATION = [
  "Среднее профессиональное медицинское образование в сфере косметологии.",
  "Высшее медицинское образование с профильной подготовкой в области косметологии.",
  "Дополнительное профессиональное обучение и повышение квалификации в области эстетической косметологии.",
];

export default function About() {
  return (
    <section id="about" className="section-dash py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead
          eyebrow="Команда"
          title="О специалистах"
          intro="Команда Idol face by DR. Míla — профессиональный подход, внимание к индивидуальным особенностям и сопровождение пациента."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TEAM.map((p, i) => (
            <article key={p.name} className="group text-center">
              <div className="relative aspect-[4/5] overflow-hidden border border-frame bg-secondary p-2.5">
                <div className="h-full w-full overflow-hidden border border-border/80">
                  <img
                    src={p.photo}
                    alt={`Специалист ${p.name}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span className="absolute left-5 top-5 bg-background/85 px-2 py-0.5 font-head text-sm text-primary">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-head text-2xl font-normal">Специалист {p.name}</h3>
              <p className="mt-1.5 text-muted-foreground">
                {p.role} · <span className="text-primary">{p.years}</span>
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <div className="border border-frame bg-card/60 p-7 md:p-9">
            <h3 className="mb-5 font-head text-2xl font-normal">Образование и квалификация</h3>
            <ul className="space-y-4">
              {EDUCATION.map((e) => (
                <li key={e} className="flex gap-3">
                  <Icon name="GraduationCap" size={20} className="mt-0.5 shrink-0 text-primary" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}