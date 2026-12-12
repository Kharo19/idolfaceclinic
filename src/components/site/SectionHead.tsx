interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
}

export default function SectionHead({ eyebrow, title, intro }: Props) {
  return (
    <div className="mx-auto mb-10 max-w-[760px] text-center md:mb-12">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {intro && <p className="mx-auto mt-5 max-w-[700px] text-muted-foreground leading-[1.8]">{intro}</p>}
    </div>
  );
}
