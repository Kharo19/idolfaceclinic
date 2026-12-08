import { useState, type FormEvent } from "react";
import Icon from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { PRICE } from "./priceData";
import { WHATSAPP } from "./data";

const BRANCHES = ["Сочи, Виноградная, 20А", "Дагомыс, ЖК «Аллея парк», Батумское шоссе, 28А"];
const SPECIALISTS = ["Любой специалист", "Милена", "Мальвина", "Кристина"];

type Errors = Partial<Record<"name" | "phone", string>>;

export default function Booking() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Консультация");
  const [branch, setBranch] = useState(BRANCHES[0]);
  const [specialist, setSpecialist] = useState(SPECIALISTS[0]);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const validate = () => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Укажите ваше имя";
    if (phone.replace(/\D/g, "").length < 10) e.phone = "Укажите номер телефона полностью";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    const text = [
      "Здравствуйте! Хочу записаться в Idol face.",
      `Имя: ${name.trim()}`,
      `Телефон: ${phone.trim()}`,
      `Процедура: ${service}`,
      `Филиал: ${branch}`,
      `Специалист: ${specialist}`,
      comment.trim() ? `Комментарий: ${comment.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    toast({ title: "Заявка готова", description: "Отправьте сообщение в WhatsApp — мы подтвердим время записи." });
  };

  return (
    <section id="booking" className="section-dash py-20 md:py-24">
      <div className="page-wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-3">Запись</p>
          <h2 className="font-head text-[clamp(30px,3.6vw,44px)] font-normal leading-tight">Записаться на консультацию</h2>
          <p className="mt-5 max-w-[460px] leading-[1.8] text-muted-foreground">
            Приём по предварительной записи. Оставьте имя и телефон — заявка откроется в WhatsApp, и специалист подтвердит
            удобное время.
          </p>
          <ul className="mt-8 space-y-3 text-[15px]">
            {[
              ["MessageCircle", "Ответим в WhatsApp или перезвоним"],
              ["MapPin", "Два филиала: Сочи и Дагомыс"],
              ["UserRound", "Индивидуальный подбор процедуры"],
            ].map(([icon, t]) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-frame text-primary">
                  <Icon name={icon} size={16} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="border border-frame bg-secondary p-2.5">
          <div className="space-y-5 border border-border bg-background p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm text-muted-foreground">Имя *</span>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Как к вам обращаться"
                  className="h-12 rounded-[2px] bg-card"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className="mt-1 block text-xs text-destructive">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm text-muted-foreground">Телефон *</span>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  className="h-12 rounded-[2px] bg-card"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && <span className="mt-1 block text-xs text-destructive">{errors.phone}</span>}
              </label>
            </div>

            <div>
              <span className="mb-1.5 block text-sm text-muted-foreground">Процедура</span>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger className="h-12 rounded-[2px] bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Консультация">Консультация</SelectItem>
                  {PRICE.filter((c) => c.title && !c.title.startsWith("Противопоказания")).map((c) => (
                    <SelectItem key={c.num} value={c.title as string}>
                      {c.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <span className="mb-1.5 block text-sm text-muted-foreground">Филиал</span>
                <Select value={branch} onValueChange={setBranch}>
                  <SelectTrigger className="h-12 rounded-[2px] bg-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BRANCHES.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <span className="mb-1.5 block text-sm text-muted-foreground">Специалист</span>
                <Select value={specialist} onValueChange={setSpecialist}>
                  <SelectTrigger className="h-12 rounded-[2px] bg-card">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SPECIALISTS.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm text-muted-foreground">Комментарий</span>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Опишите ваш запрос или удобное время"
                className="min-h-[96px] rounded-[2px] bg-card"
              />
            </label>

            <button type="submit" className="btn-idol w-full !text-base">
              <Icon name="Send" size={16} className="mr-2" />
              Отправить заявку
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
