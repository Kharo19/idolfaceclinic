import { LOGO, NAV } from "./data";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="page-wrap flex flex-col items-center gap-6 py-10 text-center md:flex-row md:justify-between md:text-left">
        <img src={LOGO} alt="Idol face by DR. Míla" className="h-12 w-auto rounded-md" />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border py-5 text-center text-sm text-muted-foreground">
        © 2026 Idol face by DR. Míla. Приём по предварительной записи.
      </div>
    </footer>
  );
}
