import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
import mandirDusk from "@/assets/mandir-exterior.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang } from "@/lib/i18n";
import { LotusDivider } from "./ornaments";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=23.1835725,75.7365154&travelmode=driving";

const at = "var(--sx) var(--sy)";

// Faint golden rays on the bright page, around the temple.
const outerRays = {
  backgroundImage: `repeating-conic-gradient(from var(--ray-angle) at 50% 50%, rgba(214,160,60,0) 0deg, rgba(214,160,60,0.32) 2.5deg, rgba(214,160,60,0) 5deg, rgba(214,160,60,0) 15deg)`,
  maskImage: "radial-gradient(circle at 50% 50%, #000 8%, rgba(0,0,0,0.55) 28%, transparent 62%)",
  WebkitMaskImage:
    "radial-gradient(circle at 50% 50%, #000 8%, rgba(0,0,0,0.55) 28%, transparent 62%)",
} as CSSProperties;

// Light rising out of the shikhara into the dusk sky, inside the photo. The
// second mask layer keeps the rays above the kalash, off the temple itself.
const innerMask = `radial-gradient(circle at ${at}, #000 0%, rgba(0,0,0,0.6) 30%, transparent 75%), linear-gradient(to bottom, #000 0%, #000 var(--sy), transparent calc(var(--sy) + 10%))`;
const innerRays = {
  backgroundImage: `repeating-conic-gradient(from var(--ray-angle) at ${at}, rgba(255,222,140,0) 0deg, rgba(255,222,140,0.45) 2deg, rgba(255,222,140,0) 4.5deg, rgba(255,222,140,0) 13deg)`,
  maskImage: innerMask,
  WebkitMaskImage: innerMask,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as CSSProperties;

// The photo has no frame: it melts into the page on every side. Two soft
// linear fades (rather than one oval) keep it from reading as a cut-out shape:
// the dark dusk sky dissolves upward into the rays, the sides into the page.
// --ft: where the top fade ends (it must stay above the kalash).
// --fl/--fr: where the side fades end; on desktop the left fade is long, so
// the temple dissolves into the text beside it.
const photoMask =
  "linear-gradient(to bottom, transparent 0%, #000 var(--ft), #000 72%, transparent 100%), linear-gradient(to right, transparent 0%, #000 var(--fl), #000 var(--fr), transparent 100%)";
const photoFade = {
  maskImage: photoMask,
  WebkitMaskImage: photoMask,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as CSSProperties;
// A warm wash over the sky, so what is left of the deep blue fades gold-brown
// into the cream instead of muddy grey.
const warmWash = {
  backgroundImage:
    "linear-gradient(180deg, rgba(222,160,70,0.55) 0%, rgba(222,160,70,0.25) 30%, rgba(222,160,70,0) 50%)",
} as CSSProperties;

const innerGlow = {
  backgroundImage: `radial-gradient(circle at ${at}, rgba(255,236,180,0.85) 0%, rgba(255,200,90,0.35) 9%, rgba(255,200,90,0) 30%)`,
} as CSSProperties;

// --------------------------------------------------------------------------
// The temple at dusk, unframed and fading into the bright page beside the
// text, light streaming out of its shikhara. Text is the site's own.
// --------------------------------------------------------------------------
export function Mandir() {
  const { ref, shown } = useInView<HTMLElement>(0.2);
  const { t } = useLang();

  return (
    <section
      ref={ref}
      id="mandir"
      data-shown={shown}
      aria-labelledby="mandir-heading"
      className="group/reveal relative isolate overflow-hidden bg-[radial-gradient(ellipse_75%_70%_at_50%_30%,#FFF4D6_0%,#FAEFD8_45%,#F6EBD6_100%)] py-20 text-[#4A3426] lg:bg-[radial-gradient(ellipse_60%_80%_at_72%_50%,#FFF4D6_0%,#FAEFD8_45%,#F6EBD6_100%)] lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* ------------------------------ temple ------------------------------ */}
        {/* Mobile: full width above the text, a 4:5 crop. Desktop: a square
            covering the right 56% of the section, top to bottom, behind the text.
            --sx/--sy: where the light comes from, the kalash on the shikhara, as
            a percentage of the frame. The photo (588×1049) is cropped to 4:5 at
            object-position 50% 70% on mobile and to a square at 50% 50% on
            desktop, which puts the kalash at 28.6% and 33.9% from the top. */}
        <figure
          className={`relative -mx-6 -mt-20 mb-4 [--sx:48.3%] [--sy:28.6%] lg:absolute lg:right-0 lg:top-[calc(50%-min(max(28vw,320px),450px))] lg:m-0 lg:w-[min(max(56vw,640px),900px)] lg:[--sy:33.9%] ${revealClass}`}
        >
          {/* rays spreading over the page from the kalash, at a fixed size so a
              bigger photo does not make them bigger and bolder */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[var(--sx)] top-[var(--sy)] -z-10 aspect-square w-[1220px] -translate-x-1/2 -translate-y-1/2 animate-temple-rays"
            style={outerRays}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[var(--sx)] top-[var(--sy)] -z-10 aspect-square w-[570px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,240,195,0.95)_0%,rgba(255,226,150,0.45)_30%,rgba(255,226,150,0)_65%)]"
          />

          <div
            className="relative aspect-[4/5] overflow-hidden [--fl:12%] [--fr:88%] [--ft:16%] lg:aspect-square lg:[--fl:40%] lg:[--fr:90%] lg:[--ft:24%]"
            style={photoFade}
          >
            <img
              src={mandirDusk}
              alt={t("मंदिर का बाहरी दृश्य", "The temple from outside, at dusk")}
              width={588}
              height={1049}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-[1.08] object-cover object-[50%_70%] transition-transform lg:object-[50%_50%] duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/reveal:scale-100 motion-reduce:scale-100 motion-reduce:transition-none"
              style={{ transformOrigin: "var(--sx) var(--sy)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen animate-temple-rays"
              style={innerRays}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={innerGlow}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={warmWash}
            />
          </div>
        </figure>

        {/* ------------------------------- words ------------------------------- */}
        {/* relative: keeps the text above the photo where they overlap */}
        <div className="relative lg:max-w-[46%]">
          <p
            className={`flex items-center gap-2 font-royal text-sm font-medium text-[#9A6618] sm:text-base ${revealClass}`}
            style={{ transitionDelay: "200ms" }}
          >
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0" />
            {t("मुरलीपुरा · बड़नगर मेन रोड · उज्जैन", "Muralipura · Badnagar Main Road · Ujjain")}
          </p>

          <h2
            id="mandir-heading"
            className={`mt-3 font-royal text-[clamp(1.7rem,7.4vw,2.5rem)] font-extrabold leading-tight text-[#A3231B] sm:text-5xl lg:whitespace-nowrap ${revealClass}`}
            style={{ transitionDelay: "350ms" }}
          >
            {t("जानिए माँ के दिव्य धाम को", "Discover Maa's Divine Abode")}
          </h2>

          <div className={revealClass} style={{ transitionDelay: "450ms" }}>
            <LotusDivider className="mt-4 h-auto w-44 sm:w-52" />
          </div>

          <div
            className={`mt-6 max-w-xl space-y-4 font-royal text-[1.05rem] leading-[1.85] sm:text-lg ${revealClass}`}
            style={{ transitionDelay: "550ms" }}
          >
            <p>
              {t(
                <>
                  मध्यप्रदेश की पावन नगरी{" "}
                  <span className="font-semibold text-[#A3231B]">उज्जैन</span> में, मुरलीपुरा बड़नगर
                  मेन रोड पर स्थित यह दिव्य सिद्धपीठ — जहाँ पहुँचते ही मन शांत हो जाता है।
                </>,
                <>
                  In the holy city of <span className="font-semibold text-[#A3231B]">Ujjain</span>,
                  Madhya Pradesh, on Badnagar Main Road at Muralipura, stands this divine
                  Siddhapeeth, where the mind grows calm the moment you arrive.
                </>,
              )}
            </p>
            <p>
              {t(
                "देशभर से श्रद्धालु साधना एवं अनुष्ठान हेतु पधारते हैं।",
                "Devotees come from all over the country for sadhana and rituals.",
              )}
            </p>
          </div>

          <div className={`mt-9 max-w-xl ${revealClass}`} style={{ transitionDelay: "700ms" }}>
            <h3 className="font-royal text-xl font-semibold text-[#D9822B] sm:text-2xl">
              {t("मंदिर तक पहुँचें", "Reach the Temple")}
            </h3>
            <p className="mt-2 font-royal text-[1.05rem] leading-[1.85] sm:text-lg">
              {t(
                "महाकालेश्वर ज्योतिर्लिंग से केवल 3 किलोमीटर दूर स्थित — माँ बगलामुखी सिद्धपीठ तक आसानी से पहुँचें।",
                "Just 3 kilometres from the Mahakaleshwar Jyotirlinga, the Maa Bagalamukhi Siddhapeeth is easy to reach.",
              )}
            </p>
          </div>

          <div className={revealClass} style={{ transitionDelay: "850ms" }}>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 border-l-[10px] border-[#D9822B] bg-[#A3231B] px-7 py-3.5 font-royal text-lg font-semibold text-[#FBF1DC] shadow-[0_14px_30px_-16px_rgba(90,26,20,0.8)] transition-colors hover:bg-[#8E1D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAEFD8]"
            >
              <MapPin aria-hidden="true" className="h-5 w-5" />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
