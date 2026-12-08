import { LOGO } from "./data";
import HeroGallery from "./HeroGallery";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid w-[min(1040px,calc(100%-40px))] grid-cols-1 items-center gap-10 py-10 md:w-[min(1040px,calc(100%-64px))] md:min-h-[calc(100vh-69px)] md:grid-cols-2 md:gap-16 md:py-9"
      style={{ fontSize: "var(--hero-size-body)" }}
    >
      <div className="anim-up flex flex-col items-center text-center">
        <p className="mb-[22px] text-[0.7em] font-bold uppercase tracking-[0.16em] text-primary">
          Пространство эстетической медицины
        </p>
        <img
          src={LOGO}
          alt="Idol face by DR. Míla"
          className="mb-[26px] w-[260px] rounded-[18px] sm:w-[300px]"
        />
        <h1 className="mb-[30px] max-w-[400px] border-y border-border py-4 font-head text-[1.1em] italic leading-[1.55] font-normal">
          «Естественная красота не требует шаблонов»
        </h1>
        <a href="#booking" className="btn-idol">
          Записаться на консультацию
        </a>
        <p className="mt-3.5 text-[0.8em] tracking-[0.08em] text-muted-foreground">Сочи · Дагомыс</p>
      </div>

      <HeroGallery />
    </section>
  );
}