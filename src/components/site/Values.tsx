const VALUES = [
  { title: "Экспертность", text: "Профессиональный медицинский подход" },
  { title: "Индивидуальность", text: "Персональный подбор процедур" },
  { title: "Технологии", text: "Современные методы эстетической медицины" },
  { title: "Внимание", text: "Забота и сопровождение пациента" },
];

export default function Values() {
  return (
    <div className="border-y border-border bg-secondary/60">
      <div className="page-wrap grid grid-cols-2 lg:grid-cols-4">
        {VALUES.map((v, i) => (
          <div
            key={v.title}
            className={`px-4 py-7 text-center md:px-6 ${i % 2 === 1 ? "border-l" : ""} ${
              i > 1 ? "border-t lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""} border-border`}
          >
            <strong className="block font-head text-xl font-normal">{v.title}</strong>
            <span className="mt-1.5 block text-sm text-muted-foreground">{v.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
