import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHead from "./SectionHead";

const FAQ = [
  {
    q: "Больно ли делать процедуры?",
    a: "Ощущения зависят от выбранной процедуры и индивидуальных особенностей. Подробности можно обсудить на консультации.",
  },
  {
    q: "Как подготовиться к первому визиту?",
    a: "Рекомендации по подготовке будут добавлены после согласования со специалистом.",
  },
  {
    q: "Когда будет виден результат?",
    a: "Сроки и ожидаемый эффект зависят от процедуры и индивидуальных особенностей. Их определяет специалист.",
  },
  {
    q: "Есть ли противопоказания?",
    a: "У каждой процедуры есть свои противопоказания. Перед процедурой необходимо обсудить состояние здоровья со специалистом.",
  },
  { q: "Можно ли записаться онлайн?", a: "Да. Для записи воспользуйтесь контактами в нижней части страницы." },
  {
    q: "Можно ли получить индивидуальную консультацию?",
    a: "Свяжитесь со специалистом удобным способом, чтобы уточнить формат консультации.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="section-dash py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead eyebrow="Вопросы" title="Частые вопросы" />
        <Accordion type="single" collapsible defaultValue="item-0" className="mx-auto max-w-[820px] border-t border-border">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left font-head text-lg font-normal hover:no-underline md:text-xl">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
