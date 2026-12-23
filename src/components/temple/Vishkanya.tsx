import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import havanAgni from "@/assets/havan-agni-light.webp";
import vishkanyaImg from "@/assets/vishkanya-hero.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang, type Bi } from "@/lib/i18n";

// Text is the temple's own, carried over from the old Mandir section.
const steps: { title: Bi; body: Bi }[] = [
  {
    title: { hi: "कुंडली परीक्षण", en: "Kundali Examination" },
    body: {
      hi: "व्यक्तिगत दोष विश्लेषण एवं मार्गदर्शन।",
      en: "A personal reading of the dosha, with guidance.",
    },
  },
  {
    title: { hi: "वैदिक आह्वान", en: "Vedic Invocation" },
    body: {
      hi: "विशेष मन्त्रों से देवी का आह्वान।",
      en: "The Devi is invoked with special mantras.",
    },
  },
  {
    title: { hi: "सहस्रधारा अभिषेक", en: "Sahasradhara Abhishek" },
    body: {
      hi: "हज़ार धाराओं से दिव्य अभिषेक प्रक्रिया।",
      en: "A divine abhishek poured in a thousand streams.",
    },
  },
];

const numerals: Bi[] = [
  { hi: "१", en: "1" },
  { hi: "२", en: "2" },
  { hi: "३", en: "3" },
];

// --------------------------------------------------------------------------
// Layout after Linga Bhairavi's rituals banner: a big red title resting on
// the top edge of a wide photo banner; the intro sits on the photo's deep red
// side. On entering view the photo settles from a slight zoom.
// --------------------------------------------------------------------------
export function Vishkanya() {
  const { ref, shown } = useInView<HTMLElement>(0.2);
  const { lang, t, pick } = useLang();

  return (
    <section
      ref={ref}
      id="vishkanya"
      data-shown={shown}
      aria-labelledby="vishkanya-heading"
      className="group/reveal relative isolate overflow-hidden bg-[linear-gradient(180deg,#F8F1E4_0%,#F2E5CC_100%)] py-20 text-[#4A3426] lg:py-28"
    >
      {/*
        Ambient prop, as in the Devi section: the havan fire, very faint and
        blurred, rising from the empty bottom-left corner beside the button (the right
        corner is taken by the floating call and WhatsApp buttons).
        The photo was shot on black; havan-agni-light.webp is that fire keyed
        to transparency so it sits on the cream.
      */}
      <img
        src={havanAgni}
        alt=""
        aria-hidden="true"
        width={415}
        height={671}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -bottom-16 -left-4 -z-10 w-[clamp(120px,30vw,160px)] opacity-40 blur-[1.5px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_55%,#000_30%,transparent_80%)] lg:-bottom-40 lg:left-[1%] lg:w-[clamp(210px,18vw,280px)] lg:opacity-45"
      />

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* ----------------------- title just above the banner ----------------------- */}
        <h2
          id="vishkanya-heading"
          className={`relative z-10 mb-[0.2em] font-royal font-extrabold leading-[1.15] text-[#A3231B] lg:px-[6%] ${
            lang === "en" ? "text-[clamp(2rem,3.9vw,3.6rem)]" : "text-[clamp(2.2rem,5.2vw,4.75rem)]"
          } ${revealClass}`}
        >
          {t("लक्ष्मी विषकन्या दोष निवारण महापूजा", "Lakshmi Vishkanya Dosh Nivaran Mahapuja")}
        </h2>

        {/* --------------------------------- banner --------------------------------- */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#2E0105] sm:aspect-[16/9] lg:aspect-[3/1]">
          <img
            src={vishkanyaImg}
            alt={t(
              "लाल चुनरी ओढ़े मुस्कुराती कन्या, जिसके सिर पर माँ का आशीर्वाद भरा हाथ है",
              "A smiling girl in a red chunri, with a blessing hand resting on her head",
            )}
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-[1.1] object-cover object-[95%_45%] transition-transform duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/reveal:scale-100 motion-reduce:scale-100 motion-reduce:transition-none sm:object-[70%_45%] lg:object-[50%_42%]"
          />
          {/* deep red side for the words */}
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(46,1,5,0.9)_0%,rgba(46,1,5,0.72)_30%,rgba(46,1,5,0.2)_48%,rgba(46,1,5,0)_58%)] lg:block" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(46,1,5,0.95)_0%,rgba(46,1,5,0.75)_28%,rgba(46,1,5,0)_55%)] lg:hidden" />

          <p
            className={`absolute inset-x-0 bottom-0 p-6 font-royal text-xl font-medium leading-[1.6] text-[#FBF1DC] sm:p-10 sm:text-2xl lg:inset-x-auto lg:bottom-auto lg:left-[7%] lg:top-1/2 lg:max-w-[38%] lg:-translate-y-1/2 lg:p-0 lg:text-[clamp(1.1rem,1.75vw,1.85rem)] ${revealClass}`}
            style={{ transitionDelay: "500ms" }}
          >
            {t(
              "संपूर्ण भारतवर्ष में यह दिव्य एवं दुर्लभ साधना केवल इसी सिद्धपीठ में संपन्न कराई जाती है — सिद्ध योगियों के मार्गदर्शन में।",
              "In all of India, this rare and divine sadhana is performed only at this Siddhapeeth, under the guidance of accomplished yogis.",
            )}
          </p>
        </div>

        {/* ---------------------------------- steps --------------------------------- */}
        <ol className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-0 lg:mt-16">
          {steps.map((step, i) => (
            <li
              key={step.title.en}
              className={`sm:border-l sm:border-[#B8892E]/40 sm:px-8 sm:first:border-l-0 sm:first:pl-0 lg:px-12 ${revealClass}`}
              style={{ transitionDelay: `${800 + i * 200}ms` }}
            >
              <span
                aria-hidden="true"
                className="block font-royal text-4xl font-extrabold leading-none text-[#B8892E]/70"
              >
                {pick(numerals[i])}
              </span>
              <h3 className="mt-3 font-royal text-2xl font-bold text-[#A3231B]">
                {pick(step.title)}
              </h3>
              <p className="mt-2 font-royal text-lg leading-relaxed text-[#4A3426]">
                {pick(step.body)}
              </p>
            </li>
          ))}
        </ol>

        <div
          className={`mt-12 flex justify-center lg:mt-14 ${revealClass}`}
          style={{ transitionDelay: "1400ms" }}
        >
          <Link
            to="/vishkanya_puja"
            className="inline-flex items-center gap-3 border-l-[10px] border-[#D9822B] bg-[#A3231B] px-7 py-3.5 font-royal text-lg font-semibold text-[#FBF1DC] shadow-[0_14px_30px_-16px_rgba(90,26,20,0.8)] transition-colors hover:bg-[#8E1D16] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EAD6]"
          >
            {t("अधिक जानें", "Learn More")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
