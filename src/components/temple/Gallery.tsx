import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import chitra1 from "@/assets/gallery/chitra-1.webp";
import chitra2 from "@/assets/gallery/chitra-2.webp";
import chitra3 from "@/assets/gallery/chitra-3.webp";
import chitra4 from "@/assets/gallery/chitra-4.webp";
import chitra5 from "@/assets/gallery/chitra-5.webp";
import chitra6 from "@/assets/gallery/chitra-6.webp";
import chitra7 from "@/assets/gallery/chitra-7.webp";
import chitra8 from "@/assets/gallery/chitra-8.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang } from "@/lib/i18n";
import { LotusDivider } from "./ornaments";
import { svgUrl, toranTile, yantraTile } from "./ornament-tiles";

type Photo = {
  src: string;
  alt: string;
  altEn: string;
  w: number;
  h: number;
  /** object-position for the cropped tile */
  focus: string;
  /** grid placement: mobile (2 columns) and desktop (12 columns, 2 rows) */
  place: string;
  feature?: boolean;
};

/*
 * Desktop: two rows on a 12-column grid. Maa sits in the middle across both
 * rows in an arch; the photos around her take uneven widths (2/3 | 3 | 2/2
 * above, 3/2 | 3 | 4 below) so the rows never line up symmetrically.
 */
// In reading order of the desktop layout, so tab order and the lightbox
// arrows follow what the eye sees.
const photos: Photo[] = [
  {
    src: chitra5,
    alt: "रात्रि में आलोकित मंदिर",
    altEn: "The temple lit up at night",
    w: 900,
    h: 1600,
    focus: "50% 55%",
    place: "col-start-2 row-start-1 lg:col-start-1 lg:col-span-2 lg:row-start-1",
  },
  {
    src: chitra2,
    alt: "मंदिर का मंडप",
    altEn: "The temple mandap",
    w: 413,
    h: 679,
    focus: "50% 55%",
    place: "col-start-2 row-start-2 lg:col-start-3 lg:col-span-3 lg:row-start-1",
  },
  {
    src: chitra1,
    alt: "माँ बगलामुखी के दर्शन",
    altEn: "Darshan of Maa Bagalamukhi",
    w: 415,
    h: 742,
    focus: "50% 45%",
    place: "col-start-1 row-start-1 row-span-2 lg:col-start-6 lg:col-span-3 lg:row-span-2",
    feature: true,
  },
  {
    src: chitra8,
    alt: "गर्भगृह का द्वार",
    altEn: "The doorway of the sanctum",
    w: 900,
    h: 1600,
    focus: "50% 62%",
    place:
      "col-start-1 row-start-4 row-span-2 lg:col-start-9 lg:col-span-2 lg:row-start-1 lg:row-span-1",
  },
  {
    src: chitra7,
    alt: "मंदिर प्रांगण",
    altEn: "The temple courtyard",
    w: 900,
    h: 1600,
    focus: "50% 55%",
    place: "col-start-2 row-start-5 lg:col-start-11 lg:col-span-2 lg:row-start-1",
  },
  {
    src: chitra4,
    alt: "मंदिर प्रांगण में श्रद्धालु",
    altEn: "Devotees in the temple courtyard",
    w: 900,
    h: 1600,
    focus: "50% 68%",
    place: "col-span-2 row-start-6 lg:col-start-1 lg:col-span-3 lg:row-start-2",
  },
  {
    src: chitra3,
    alt: "मंदिर प्रांगण में स्वामी जी",
    altEn: "Swami Ji in the temple courtyard",
    w: 405,
    h: 689,
    focus: "50% 55%",
    place: "col-start-2 row-start-4 lg:col-start-4 lg:col-span-2 lg:row-start-2",
  },
  {
    src: chitra6,
    alt: "रात्रि में मंदिर परिसर का दृश्य",
    altEn: "The temple grounds at night",
    w: 900,
    h: 1600,
    focus: "50% 50%",
    place: "col-span-2 row-start-3 lg:col-start-9 lg:col-span-4 lg:row-start-2",
  },
];

const texture = svgUrl(yantraTile("#C99A3E"));

// --------------------------------------------------------------------------
// चित्र संग्रह — eight photographs in gold mats, Maa at the centre.
// --------------------------------------------------------------------------
/** `headingAs="h1"` when the gallery is a page of its own. */
export function Gallery({ headingAs: Heading = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { ref, shown } = useInView<HTMLElement>(0.15);
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      id="gallery"
      data-shown={shown}
      aria-labelledby="gallery-heading"
      className="group/reveal relative isolate overflow-hidden bg-[linear-gradient(180deg,#F6E7C3_0%,#FBF3DF_40%,#F6E7C3_100%)] pb-20 pt-24 lg:pb-28 lg:pt-32"
    >
      {/* toran along the top edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-10"
        style={{ backgroundImage: svgUrl(toranTile), backgroundSize: "auto 40px" }}
      />
      {/* faint yantra lattice */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{ backgroundImage: texture, backgroundSize: "96px 96px" }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="flex flex-col items-center text-center">
          <Heading
            id="gallery-heading"
            className={`font-royal text-[clamp(2.2rem,9vw,3.75rem)] font-extrabold leading-tight text-[#A3231B] ${revealClass}`}
          >
            {t("चित्र संग्रह", "Photo Gallery")}
          </Heading>
          <div className={revealClass} style={{ transitionDelay: "150ms" }}>
            <LotusDivider className="mt-3 h-auto w-56" />
          </div>
        </header>

        <ul className="mt-12 grid auto-rows-[52vw] grid-cols-2 gap-3 sm:auto-rows-[40vw] sm:gap-4 lg:mt-16 lg:auto-rows-[clamp(240px,23vw,330px)] lg:grid-cols-12 lg:gap-5">
          {photos.map((p, i) => (
            <li
              key={p.src}
              className={`${p.place} ${revealClass}`}
              style={{ transitionDelay: `${250 + i * 110}ms` }}
            >
              <Tile photo={p} onOpen={() => setOpen(i)} />
            </li>
          ))}
        </ul>
      </div>

      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Tile({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  const { t } = useLang();
  const alt = t(photo.alt, photo.altEn);
  const arch = photo.feature;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={t(`${alt} — बड़ा देखें`, `${alt}: view larger`)}
      className={`group relative block h-full w-full cursor-zoom-in p-1.5 text-left shadow-[0_18px_40px_-22px_rgba(110,60,10,0.6)] transition-shadow duration-500 hover:shadow-[0_26px_50px_-22px_rgba(110,60,10,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3231B] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF3DF] sm:p-2 ${
        arch
          ? "rounded-t-full bg-[linear-gradient(180deg,#E9C77B,#B8892E)]"
          : "bg-[linear-gradient(145deg,#E9C77B,#B8892E_55%,#E9C77B)]"
      }`}
    >
      {/* cream mat with a fine gold line inside the frame */}
      <span
        className={`relative block h-full w-full overflow-hidden bg-[#FBF4E4] p-1 sm:p-1.5 ${arch ? "rounded-t-full" : ""}`}
      >
        <span
          className={`relative block h-full w-full overflow-hidden ring-1 ring-[#B8892E]/60 ${arch ? "rounded-t-full" : ""}`}
        >
          <img
            src={photo.src}
            alt={alt}
            width={photo.w}
            height={photo.h}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: photo.focus }}
            className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {/* soft golden light across the photo on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,236,180,0.35)_50%,transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        </span>
      </span>
    </button>
  );
}

function Lightbox({
  index,
  onChange,
  onClose,
}: {
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = photos.length;
  const go = useCallback((d: number) => onChange((index + d + n) % n), [index, n, onChange]);
  const photo = photos[index];
  const { t } = useLang();
  const alt = t(photo.alt, photo.altEn);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const navBtn =
    "absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#E9C77B]/60 bg-[#2A1208]/60 text-[#F6E3B4] transition-colors hover:bg-[#A3231B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C77B]";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A0C06]/92 p-4 backdrop-blur-sm sm:p-10"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t("बंद करें", "Close")}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-[#E9C77B]/60 text-[#F6E3B4] transition-colors hover:bg-[#A3231B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C77B]"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        aria-label={t("पिछला चित्र", "Previous photo")}
        className={`${navBtn} left-3 sm:left-6`}
        onClick={(e) => {
          e.stopPropagation();
          go(-1);
        }}
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>

      <figure
        className="relative max-h-full border border-[#E9C77B]/70 bg-[#FBF4E4] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:p-2"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={alt}
          width={photo.w}
          height={photo.h}
          className="block max-h-[calc(100vh-6rem)] w-auto max-w-[calc(100vw-7rem)] object-contain"
        />
      </figure>

      <button
        type="button"
        aria-label={t("अगला चित्र", "Next photo")}
        className={`${navBtn} right-3 sm:right-6`}
        onClick={(e) => {
          e.stopPropagation();
          go(1);
        }}
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>,
    document.body,
  );
}
