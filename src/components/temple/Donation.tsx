import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Lock } from "lucide-react";
import donationPhoto from "@/assets/donation-photo.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang } from "@/lib/i18n";

const amounts = [101, 251, 501, 1100, 2100, 5100];

// Soft light falling from above, the same slowly turning rays as the Mandir.
const rays = {
  backgroundImage:
    "repeating-conic-gradient(from var(--ray-angle) at 50% 0%, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.5) 2.5deg, rgba(255,255,255,0) 5deg, rgba(255,255,255,0) 14deg)",
  maskImage:
    "radial-gradient(ellipse 70% 80% at 50% 0%, #000 0%, rgba(0,0,0,0.45) 40%, transparent 80%)",
  WebkitMaskImage:
    "radial-gradient(ellipse 70% 80% at 50% 0%, #000 0%, rgba(0,0,0,0.45) 40%, transparent 80%)",
} as CSSProperties;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF8]";

// --------------------------------------------------------------------------
// मंदिर सेवा — the closing call: a large photo with the appeal on a card that
// overlaps it. Text is the site's own.
// Photo: replace src/assets/donation-photo.webp (about 1:1).
// --------------------------------------------------------------------------
export function Donation() {
  const { ref, shown } = useInView<HTMLElement>(0.2);
  const { lang, t } = useLang();

  return (
    <section
      ref={ref}
      id="donation"
      data-shown={shown}
      aria-labelledby="donation-heading"
      // The light ground melts down into the frieze's paper colour (#FEEED3),
      // so the story strip below reads as the ground of this section.
      className="group/reveal relative isolate overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,#FFFBEF_0%,rgba(255,251,239,0)_70%),linear-gradient(180deg,#FBEFD4_0%,#FCF2DC_45%,#FEEED3_100%)] px-5 pb-16 pt-20 text-[#4A2A12] sm:px-8 lg:px-10 lg:pb-24 lg:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 animate-temple-rays"
        style={rays}
      />

      <div className="relative mx-auto grid max-w-[1180px] lg:grid-cols-12 lg:items-center">
        {/* photo */}
        <figure className={`relative lg:col-span-7 lg:col-start-1 lg:row-start-1 ${revealClass}`}>
          <img
            src={donationPhoto}
            alt={t(
              "चाँदी के कलश में लक्ष्मी अंकित सिक्के, कमल एवं पुष्प",
              "Silver coins bearing Goddess Lakshmi in a silver kalash, with a lotus and flowers",
            )}
            width={1200}
            height={1500}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-[50%_42%] shadow-[0_40px_70px_-45px_rgba(70,30,10,0.75)] sm:aspect-[16/11] lg:aspect-[1/0.98]"
          />
        </figure>

        {/* the appeal, on a card overlapping the photo */}
        <div
          className={`relative z-10 mx-4 -mt-16 bg-[#FFFDF8] px-7 py-10 shadow-[0_30px_60px_-38px_rgba(70,30,10,0.55)] sm:mx-10 sm:-mt-24 sm:px-12 sm:py-12 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0 lg:px-14 lg:py-16 xl:px-16 ${revealClass}`}
          style={{ transitionDelay: "200ms" }}
        >
          <p className="font-royal text-base font-semibold text-[#9A5A12] sm:text-lg">
            {t("सेवा एवं सहयोग", "Seva & Support")}
          </p>

          <h2
            id="donation-heading"
            className={`mt-2 font-royal font-extrabold leading-[1.18] text-[#2B140D] ${
              lang === "en"
                ? "text-[clamp(1.8rem,7.2vw,2.6rem)] lg:text-[clamp(2.2rem,3.3vw,3.1rem)]"
                : "text-[clamp(2.2rem,4.6vw,3.6rem)]"
            }`}
          >
            {t("मंदिर सेवा में", "Offer Your Share")}
            <br />
            {t("अपना योगदान दें", "in the Temple's Seva")}
          </h2>

          <p className="mt-4 font-royal text-[1.08rem] leading-[1.75] text-[#8A6A45] sm:text-[1.2rem]">
            {t(
              "आपका दान मंदिर के अनुष्ठान, अन्नदान, गौसेवा और भक्तों की सहायता में उपयोग किया जाता है। माँ की कृपा सदा आप पर बनी रहे।",
              "Your donation supports the temple's rituals, annadaan (free meals), the care of cows and help for devotees. May Maa's grace always be with you.",
            )}
          </p>

          <Link
            to="/donate"
            className={`mt-8 inline-flex items-center gap-3 border-l-[12px] border-[#E8955A] bg-[#B23A2E] px-8 py-4 font-royal text-xl font-semibold text-[#FFF5DC] shadow-[0_16px_30px_-18px_rgba(90,26,20,0.85)] transition-colors hover:bg-[#9A2E23] ${focusRing}`}
          >
            <Heart aria-hidden="true" className="h-5 w-5 fill-[#FFD27A] text-[#FFD27A]" />
            {t("अभी दान करें", "Donate Now")}
          </Link>

          {/* the offerings, each opening the donate page with that amount */}
          <ul className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
            {amounts.map((a) => (
              <li key={a}>
                <Link
                  to="/donate"
                  search={{ amount: a }}
                  aria-label={t(
                    `₹${a.toLocaleString("en-IN")} दान करें`,
                    `Donate ₹${a.toLocaleString("en-IN")}`,
                  )}
                  className={`flex h-12 items-center justify-center border border-[#D9B25A]/80 bg-[#FFF8EA] font-royal text-lg font-bold text-[#5A1A14] transition-colors duration-300 hover:border-[#B23A2E] hover:bg-[#B23A2E] hover:text-[#FFF5DC] ${focusRing}`}
                >
                  ₹{a.toLocaleString("en-IN")}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-5 inline-flex items-center gap-2 font-royal text-sm text-[#8A6A45]">
            <Lock aria-hidden="true" className="h-4 w-4" />
            {t("सुरक्षित भुगतान", "Secure payment")}
          </p>
        </div>
      </div>
    </section>
  );
}
