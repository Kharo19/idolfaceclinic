import SectionHead from "./SectionHead";

const REQUESTS = [
  "Возрастные изменения и снижение упругости кожи",
  "Потеря чёткости овала лица",
  "Морщины и заломы",
  "Снижение тонуса и качества кожи",
  "Отёчность и изменение контуров лица",
  "Недостаточный объём и асимметрия губ",
  "Пигментация и неровный тон кожи",
  "Акне, постакне и несовершенства кожи",
  "Локальные жировые отложения",
  "Желание сохранить естественную красоту и замедлить процессы старения",
];

export default function Requests() {
  return (
    <section id="requests" className="section-dash py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead
          eyebrow="Запросы пациентов"
          title="С чем к нам обращаются"
          intro="Эстетические запросы, с которыми пациенты приходят к специалистам Idol face by DR. Míla."
        />
        <div className="mx-auto grid max-w-[1080px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {REQUESTS.map((r, i) => (
            <div
              key={r}
              className="flex min-h-[140px] flex-col justify-between gap-4 border border-frame bg-card/60 px-5 py-5 text-[15px] leading-[1.55] transition-all duration-300 hover:-translate-y-0.5 hover:border-taupe hover:bg-secondary"
            >
              <span className="font-head text-xl leading-none text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span>{r}</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-[780px] border-y border-taupe px-6 py-6 text-center font-head text-xl leading-relaxed">
          Главный акцент — на индивидуальном подходе и подборе решений с учётом особенностей каждого пациента.
        </p>
      </div>
    </section>
  );
}
