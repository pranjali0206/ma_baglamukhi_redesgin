import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, MapPin, MoveRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

import poojasData from "@/data/poojas.json";
import { formatPrice, getPuja } from "@/data/pujas";
import { useLang } from "@/lib/i18n";
import { friezeTile, svgUrl, toranTile } from "./ornament-tiles";
import { CardArch, CornerMandala, LotusDivider, PoojaIcon, type PoojaIconName } from "./ornaments";

// --------------------------------------------------------------------------
// Data: edit src/data/poojas.json. Photos live in src/assets/poojas/ and are
// matched by the "image" file name; a missing photo shows a line-art
// placeholder chosen by "icon". Each card opens /puja/<id>, and its rate comes
// from src/data/pujas.ts.
// --------------------------------------------------------------------------
type Pooja = {
  id: string;
  titleHi: string;
  titleEn: string;
  /** English meaning of the title, shown under it in English. */
  glossEn: string;
  tags: string[];
  location: string;
  image: string;
  alt: string;
  altEn: string;
  icon: PoojaIconName;
  price: string;
  duration: string;
  url: string;
};

const poojas = poojasData as Pooja[];

const photos = import.meta.glob<string>("/src/assets/poojas/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
});
const photoFor = (file: string) => photos[`/src/assets/poojas/${file}`];

const paperNoise = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.42 0 0 0 0 0.27 0 0 0 0 0.1 0 0 0 0.55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --------------------------------------------------------------------------
// Carousel state: native scroll + scroll-snap, no library.
// --------------------------------------------------------------------------
function useCarousel(count: number) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [pages, setPages] = useState(count);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const el = scrollerRef.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return 1;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return card.offsetWidth + gap;
  }, []);

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const s = step();
    const total = max <= 2 ? 1 : Math.ceil((max - 2) / s) + 1;
    const end = el.scrollLeft >= max - 2;
    setPages(total);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(end);
    setActive(end ? total - 1 : Math.min(total - 1, Math.round(el.scrollLeft / s)));
  }, [step]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  const goTo = useCallback(
    (index: number) => {
      const el = scrollerRef.current;
      if (!el) return;
      const target = Math.max(0, Math.min(pages - 1, index));
      el.scrollTo({ left: target * step(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    },
    [pages, step],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return { scrollerRef, pages, active, atStart, atEnd, goTo, onKeyDown };
}

// --------------------------------------------------------------------------
// Card
// --------------------------------------------------------------------------
function PoojaCard({ pooja }: { pooja: Pooja }) {
  const { lang, t } = useLang();
  const src = photoFor(pooja.image);
  const [broken, setBroken] = useState(false);
  const showPhoto = src && !broken;
  const price = getPuja(pooja.id)?.price;

  return (
    <Link
      to="/puja/$slug"
      params={{ slug: pooja.id }}
      data-card
      aria-label={t(`${pooja.titleHi} · ${pooja.titleEn}`, `${pooja.titleEn} · ${pooja.glossEn}`)}
      className="group relative block aspect-[6/7] shrink-0 basis-[85%] snap-start overflow-hidden bg-[#9a6a2c] outline-none transition-transform duration-500 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:basis-[62%] lg:basis-[400px]"
    >
      {showPhoto ? (
        <img
          src={src}
          alt={t(pooja.alt, pooja.altEn)}
          width={600}
          height={700}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <div
          role="img"
          aria-label={t(pooja.alt, pooja.altEn)}
          className="absolute inset-0 flex items-start justify-center bg-[radial-gradient(circle_at_50%_32%,#E9BE6A_0%,#CF9A45_38%,#A8722F_100%)] pt-[14%]"
        >
          <PoojaIcon name={pooja.icon} className="w-[44%] text-[#FBEFD2]/85" />
        </div>
      )}

      {/* readability gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(40,10,8,0)_45%,rgba(40,10,8,0.85)_100%)]" />

      {/* hover: carved arch + antique-gold inner border */}
      <CardArch className="pointer-events-none absolute inset-x-3 top-3 h-[22%] w-[calc(100%-1.5rem)] opacity-0 transition-opacity duration-500 group-hover:opacity-90 motion-reduce:transition-none" />
      <div className="pointer-events-none absolute inset-2.5 border border-[#D9B25A]/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" />

      {/* focus ring, visible on any photo */}
      <div className="pointer-events-none absolute inset-0 opacity-0 shadow-[inset_0_0_0_3px_#FBF1DC,inset_0_0_0_6px_#5A1A14] group-focus-visible:opacity-100" />

      {/* tags */}
      <div className="absolute right-4 top-4 flex flex-col items-end gap-1.5">
        {pooja.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="bg-[#A3231B] px-2 py-1 font-['EB_Garamond',serif] text-[13px] uppercase leading-none tracking-[0.12em] text-[#FBF1DC]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* title */}
      <div className="absolute inset-x-0 bottom-0 pb-6 pl-6 pr-[92px]">
        <h3
          className={`line-clamp-2 leading-[1.15] text-[#FBF1DC] ${
            lang === "en"
              ? "font-display text-[clamp(1.75rem,8vw,2.25rem)] font-semibold lg:text-[38px]"
              : "font-hindi text-[clamp(2rem,9vw,2.6rem)] lg:text-[44px]"
          }`}
        >
          {t(pooja.titleHi, pooja.titleEn)}
        </h3>
        <p className="mt-1 font-display text-xl font-semibold leading-tight text-[#F3E3C3]/90">
          {t(pooja.titleEn, pooja.glossEn)}
        </p>
        <p className="mt-2 flex items-center gap-1.5 font-['EB_Garamond',serif] text-sm text-[#F3E3C3]/85">
          <MapPin className="h-4 w-4 shrink-0 text-[#D9B25A]" aria-hidden="true" />
          {pooja.location}
        </p>
        {price && (
          <p className="mt-2.5 inline-block bg-[#FBF1DC] px-2.5 py-1 font-display text-lg font-bold leading-none text-[#8E1D16]">
            {formatPrice(price)}
          </p>
        )}
      </div>

      {/* corner triangle */}
      <div className="absolute bottom-0 right-0 h-[90px] w-[90px] bg-[#A3231B] [clip-path:polygon(100%_0,100%_100%,0_100%)]">
        <MoveRight
          className="absolute bottom-3.5 right-3 h-6 w-6 text-[#FBF1DC]"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

// --------------------------------------------------------------------------
// Section
// --------------------------------------------------------------------------
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF1DC]";

export function Poojas() {
  const { lang, t } = useLang();
  const { scrollerRef, pages, active, atStart, atEnd, goTo, onKeyDown } = useCarousel(
    poojas.length,
  );

  return (
    <section
      id="events"
      aria-labelledby="poojas-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#F3E3C3_0%,#EFDAB4_55%,#EBD3A6_100%)] text-[#4A3426]"
    >
      {/* ---------------------------- backdrop ---------------------------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.16] mix-blend-multiply"
          style={{ backgroundImage: paperNoise }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_12%_18%,rgba(255,246,222,0.7),transparent_70%),radial-gradient(ellipse_45%_35%_at_88%_30%,rgba(214,160,72,0.16),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(ellipse_50%_70%_at_15%_100%,rgba(176,116,40,0.32),transparent_70%),radial-gradient(ellipse_45%_60%_at_60%_100%,rgba(190,128,48,0.26),transparent_70%),radial-gradient(ellipse_40%_70%_at_95%_100%,rgba(168,104,36,0.3),transparent_70%)]" />
        <CornerMandala className="absolute left-0 top-0 h-40 w-40 opacity-[0.13] md:h-[220px] md:w-[220px]" />
        <CornerMandala className="absolute bottom-0 right-0 h-40 w-40 rotate-180 opacity-[0.13] md:h-[220px] md:w-[220px]" />
      </div>

      {/* toran */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-repeat-x opacity-[0.35]"
        style={{ backgroundImage: svgUrl(toranTile), backgroundSize: "auto 40px" }}
      />

      {/* ----------------------------- content ---------------------------- */}
      <div className="relative mx-auto max-w-[1400px] px-5 pb-[136px] pt-[88px] sm:px-8 md:pb-[190px] lg:px-10 lg:pt-[120px]">
        <div className="grid gap-10 lg:grid-cols-[28%_1fr] lg:items-center lg:gap-14">
          {/* heading + description */}
          <header className="lg:text-right">
            <h2 id="poojas-heading" className="text-[#5A1A14]">
              {lang === "en" ? (
                <span className="block font-display text-[2.4rem] font-semibold leading-[1.15] sm:text-5xl xl:text-[3.25rem]">
                  Poojas &amp; Offerings
                </span>
              ) : (
                <>
                  <span className="block font-hindi text-[2.6rem] leading-[1.25] sm:text-5xl xl:text-[3.5rem]">
                    पूजा एवं अनुष्ठान
                  </span>
                  <span className="mt-1 block font-display text-2xl font-semibold tracking-wide text-[#7A3A1E] sm:text-[1.9rem]">
                    Poojas &amp; Offerings
                  </span>
                </>
              )}
            </h2>

            <LotusDivider className="my-6 h-auto w-[220px] opacity-80 lg:ml-auto" />

            <p className="font-['EB_Garamond','Tiro_Devanagari_Hindi',serif] text-lg leading-[1.6] text-[#4A3426] sm:text-xl xl:text-[22px] xl:leading-[1.5]">
              {t(
                "माँ पीताम्बरा के चरणों में संकल्प सहित की गई पूजा, हवन और जाप जीवन की बाधाओं को शांत करते हैं। मंदिर के अनुभवी आचार्य प्रत्येक अनुष्ठान वैदिक विधि से आपके नाम और गोत्र के साथ संपन्न कराते हैं, चाहे आप मंदिर में उपस्थित हों या दूर से जुड़ें।",
                "Poojas, havans and japa offered with a sankalp at the feet of Maa Pitambara calm the obstacles of life. The temple's experienced acharyas perform every ritual by Vedic rites in your name and gotra, whether you are present at the temple or join from afar.",
              )}
            </p>
          </header>

          {/* carousel */}
          <div className="relative min-w-0">
            <div
              ref={scrollerRef}
              role="region"
              aria-roledescription="carousel"
              aria-label={t("पूजा एवं अनुष्ठान", "Poojas and offerings")}
              tabIndex={0}
              onKeyDown={onKeyDown}
              className={`-my-3 flex snap-x snap-mandatory gap-5 overflow-x-auto py-3 [scrollbar-width:none] lg:gap-6 [&::-webkit-scrollbar]:hidden ${focusRing}`}
            >
              {poojas.map((pooja) => (
                <PoojaCard key={pooja.id} pooja={pooja} />
              ))}
            </div>

            <button
              type="button"
              aria-label={t("पिछली पूजा", "Previous pooja")}
              onClick={() => goTo(active - 1)}
              tabIndex={atStart ? -1 : 0}
              aria-hidden={atStart}
              className={`absolute left-0 top-1/2 hidden h-[50px] w-[50px] -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#A3231B] text-[#FBF1DC] shadow-[0_10px_24px_-10px_rgba(60,15,10,0.7)] transition-opacity duration-300 hover:bg-[#8E1D16] md:flex ${focusRing} ${atStart ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("अगली पूजा", "Next pooja")}
              onClick={() => goTo(active + 1)}
              tabIndex={atEnd ? -1 : 0}
              aria-hidden={atEnd}
              className={`absolute right-0 top-1/2 hidden h-[50px] w-[50px] -translate-y-1/2 translate-x-1/3 items-center justify-center bg-[#A3231B] text-[#FBF1DC] shadow-[0_10px_24px_-10px_rgba(60,15,10,0.7)] transition-opacity duration-300 hover:bg-[#8E1D16] md:flex ${focusRing} ${atEnd ? "pointer-events-none opacity-0" : "opacity-100"}`}
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* dots */}
        <div
          role="group"
          className="mt-10 flex justify-center gap-1.5"
          aria-label={t("पूजा चुनें", "Choose a pooja")}
        >
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={t(`स्लाइड ${i + 1}`, `Slide ${i + 1}`)}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`grid h-7 w-7 place-items-center rounded-full ${focusRing}`}
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full bg-[#A3231B] transition-all duration-300 ${
                  i === active
                    ? "ring-2 ring-[#B8892E] ring-offset-2 ring-offset-[#F0DCB6]"
                    : "opacity-40"
                }`}
              />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/puja"
            className={`inline-flex items-center gap-3 border-l-[10px] border-[#D9822B] bg-[#A3231B] px-7 py-3.5 font-['EB_Garamond','Tiro_Devanagari_Hindi',serif] text-lg tracking-[0.06em] text-[#FBF1DC] [font-variant-caps:small-caps] shadow-[0_14px_30px_-16px_rgba(90,26,20,0.8)] transition-colors hover:bg-[#8E1D16] ${focusRing}`}
          >
            {t("सभी पूजा देखें · Explore All Poojas", "Explore All Poojas")}
          </Link>
        </div>
      </div>

      {/* carved frieze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72px] bg-repeat-x opacity-[0.35] md:h-[110px]"
        style={{ backgroundImage: svgUrl(friezeTile), backgroundSize: "auto 100%" }}
      />
    </section>
  );
}
