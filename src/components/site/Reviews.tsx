import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import SectionHead from "./SectionHead";

const CDN = "https://cdn.poehali.dev/projects/d6212309-a679-4151-b4bd-b37ef081737f/bucket";
const REVIEWS = [
  `${CDN}/db0d148b-293d-43d8-ab4e-f6632d8a371e.jpg`,
  `${CDN}/6db7b564-35bd-405d-833d-1a6046a37b17.jpg`,
  `${CDN}/967a2dc6-cac8-48b0-9ed2-9dee110ec79d.jpg`,
  `${CDN}/4d975510-bab4-4a2c-8c23-7702cac4d9ff.jpg`,
];

export default function Reviews() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="reviews" className="section-dash bg-secondary/50 py-20 md:py-24">
      <div className="page-wrap">
        <SectionHead eyebrow="Пациенты о нас" title="Отзывы" />
        <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 items-start gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:block sm:columns-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-4 [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(src)}
              className="block w-[78%] shrink-0 snap-center break-inside-avoid sm:mb-5 sm:w-full overflow-hidden rounded-xl border border-frame bg-background p-2 transition-shadow hover:shadow-lg"
              aria-label={`Открыть отзыв ${i + 1}`}
            >
              <img
                src={src}
                alt={`Отзыв клиентки ${i + 1}`}
                loading="lazy"
                className="block h-auto w-full rounded-lg"
              />
            </button>
          ))}
        </div>
      </div>

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-md border-frame bg-background p-2">
          <DialogTitle className="sr-only">Отзыв клиентки</DialogTitle>
          {open && <img src={open} alt="Отзыв клиентки" className="mx-auto max-h-[85vh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}