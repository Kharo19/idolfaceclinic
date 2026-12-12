import { useEffect, useState } from "react";
import Icon from "@/components/ui/icon";
import { LOGO, NAV } from "./data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_6px_24px_-18px_rgba(52,52,49,0.45)]" : ""
      }`}
    >
      <div className="mx-auto flex w-[min(1160px,calc(100%-40px))] items-center justify-between gap-8 py-3.5 md:w-[min(1160px,calc(100%-64px))]">
        <a href="#top" className="shrink-0" aria-label="Idol face by DR. Míla — на главную">
          <img src={LOGO} alt="Idol face by DR. Míla" className="h-10 w-auto rounded-md" />
        </a>

        <nav className="hidden items-center gap-7 text-[15px] text-muted-foreground lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#booking" className="btn-idol !min-h-[38px] !px-[18px] !py-2 text-[15px] max-sm:hidden">
            Записаться
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-border text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          >
            <Icon name={open ? "X" : "Menu"} size={20} />
          </button>
        </div>
      </div>
    </header>

      {open && (
        <div className="fixed inset-x-0 top-[69px] bottom-0 z-40 overflow-y-auto border-t border-border bg-background lg:hidden animate-in fade-in duration-200">
          <nav className="mx-auto flex w-[calc(100%-40px)] flex-col pt-6">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-border py-4 font-head text-2xl"
              >
                {n.label}
              </a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)} className="btn-idol mt-8 w-full text-base">
              Записаться на консультацию
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
