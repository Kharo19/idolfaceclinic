import { useEffect, useState } from "react";
import { HERO_PHOTOS } from "./data";

export default function HeroGallery() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % HERO_PHOTOS.length), 5000);
    return () => clearInterval(t);
  }, [active]);

  return (
    <figure className="anim-up-delay relative h-[420px] border border-frame bg-secondary p-2.5 md:h-full md:max-h-[600px]">
      <div className="relative h-full w-full overflow-hidden">
        {HERO_PHOTOS.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Кабинет Idol face, фото ${i + 1}`}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {HERO_PHOTOS.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Показать фото ${i + 1}`}
            className={`h-2 rounded-full border border-white/80 transition-all ${
              i === active ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </figure>
  );
}
