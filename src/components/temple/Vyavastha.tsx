import shankh from "@/assets/shankh.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang, type Bi } from "@/lib/i18n";
import { LotusDivider, PoojaIcon, type PoojaIconName } from "./ornaments";

// Text is the site's own (from the old Mandir page).
const items: { icon: PoojaIconName; title: Bi; body: Bi }[] = [
  {
    icon: "havan",
    title: { hi: "विशाल हवनशाला", en: "Grand Havan Hall" },
    body: {
      hi: "विधिपूर्वक यज्ञ एवं हवन के लिए विस्तृत व्यवस्था।",
      en: "Ample arrangements for yagya and havan performed by the proper rites.",
    },
  },
  {
    icon: "niwas",
    title: { hi: "संत निवास", en: "Sant Niwas" },
    body: {
      hi: "साधकों एवं श्रद्धालुओं के लिए शांत आवास।",
      en: "Peaceful lodging for seekers and devotees.",
    },
  },
  {
    icon: "bhandara",
    title: { hi: "नियमित भंडारे", en: "Regular Bhandaras" },
    body: {
      hi: "धार्मिक आयोजन, विशेष यज्ञ और सेवा कार्य।",
      en: "Religious gatherings, special yagyas and seva.",
    },
  },
];

// --------------------------------------------------------------------------
// श्रद्धालुओं के लिए व्यवस्था — three temple-door arches on a soft saffron
// page, the middle one raised a little.
// --------------------------------------------------------------------------
export function Vyavastha() {
  const { ref, shown } = useInView<HTMLElement>(0.2);
  const { lang, t, pick } = useLang();

  return (
    <section
      ref={ref}
      id="vyavastha"
      data-shown={shown}
      aria-labelledby="vyavastha-heading"
      className="group/reveal relative isolate overflow-hidden bg-[radial-gradient(ellipse_70%_65%_at_50%_45%,#FFF6E6_0%,#FCE9CE_55%,#F8DDB8_100%)] pb-44 pt-20 lg:py-28"
    >
      {/*
        Ambient prop, as in the Devi section: a quiet shankh in the bottom-left
        corner, bleeding off the edges and fading into the page.
      */}
      <img
        src={shankh}
        alt=""
        aria-hidden="true"
        width={438}
        height={652}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -bottom-[70px] -left-[40px] -z-10 w-[clamp(120px,32vw,170px)] -rotate-[38deg] opacity-55 blur-[0.4px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_45%,transparent_85%)] lg:-bottom-[9%] lg:-left-[2%] lg:w-[clamp(190px,17vw,270px)] lg:opacity-60"
      />
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <header className="flex flex-col items-center text-center">
          <h2
            id="vyavastha-heading"
            // In Hindi the title stays on one line on every phone: the size is
            // capped so the line (about 10.4em wide) fits the screen.
            className={`font-royal font-extrabold leading-tight text-[#A3231B] ${
              lang === "en"
                ? "text-[clamp(1.75rem,7.4vw,3.25rem)]"
                : "whitespace-nowrap text-[min(clamp(1.75rem,7.4vw,3.25rem),calc((100vw-3.5rem)/10.8))]"
            } ${revealClass}`}
          >
            {t("श्रद्धालुओं के लिए व्यवस्था", "Facilities for Devotees")}
          </h2>
          <div className={revealClass} style={{ transitionDelay: "150ms" }}>
            <LotusDivider className="mt-3 h-auto w-52" />
          </div>
          <p
            className={`mt-5 max-w-2xl font-royal text-[1.05rem] leading-[1.85] text-[#4A3426] sm:text-lg ${revealClass}`}
            style={{ transitionDelay: "300ms" }}
          >
            {t(
              "दूर-दूर से आने वाले भक्तों के लिए शांत एवं आध्यात्मिक वातावरण।",
              "A calm, spiritual setting for devotees who travel from near and far.",
            )}
          </p>
        </header>

        <ul className="mx-auto mt-14 grid max-w-[300px] gap-10 sm:max-w-none sm:grid-cols-3 sm:gap-6 lg:mt-20 lg:gap-10">
          {items.map((it, i) => (
            <li
              key={it.title.en}
              className={`${revealClass} ${i === 1 ? "sm:relative sm:-top-6" : ""}`}
              style={{ transitionDelay: `${450 + i * 180}ms` }}
            >
              <Arch icon={it.icon} title={pick(it.title)} body={pick(it.body)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Arch({ icon, title, body }: { icon: PoojaIconName; title: string; body: string }) {
  return (
    // gold border: a gradient shell with the ivory arch inset by 1.5px
    <div className="group/arch h-full rounded-t-full bg-[linear-gradient(180deg,#E2B85C,#B8892E_60%,#E2B85C)] p-[1.5px] shadow-[0_24px_44px_-26px_rgba(120,60,10,0.6)]">
      <div className="relative flex h-full flex-col items-center rounded-t-full bg-[linear-gradient(180deg,#FFFBF2_0%,#FDF3E1_100%)] px-6 pb-9 pt-14 text-center sm:px-5 lg:px-8">
        {/* inner hairline following the arch */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-t-full border border-[#C99A3E]/35"
        />

        {/* medallion with a soft lamp-glow */}
        <div className="relative grid h-24 w-24 place-items-center">
          <span
            aria-hidden="true"
            className="absolute -inset-5 rounded-full bg-[radial-gradient(circle,rgba(255,214,130,0.75)_0%,rgba(255,214,130,0)_70%)] transition-opacity duration-700 group-hover/arch:opacity-100 lg:opacity-70"
          />
          <span className="relative grid h-24 w-24 place-items-center rounded-full border border-[#C99A3E]/60 bg-[#FFF8EA] text-[#A86F1C] shadow-[inset_0_0_0_5px_#FFF8EA,inset_0_0_0_6px_rgba(201,154,62,0.35)]">
            <PoojaIcon name={icon} className="h-[4.5rem] w-[4.5rem]" />
          </span>
        </div>

        <h3 className="mt-7 font-royal text-2xl font-bold text-[#5A1A14]">{title}</h3>
        <span aria-hidden="true" className="mt-3 h-px w-12 bg-[#D9822B]/70" />
        <p className="mt-4 font-royal text-base leading-[1.8] text-[#4A3426] sm:text-[1.05rem]">
          {body}
        </p>
      </div>
    </div>
  );
}
