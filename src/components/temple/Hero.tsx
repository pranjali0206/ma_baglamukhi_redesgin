import maaHero from "@/assets/maa-hero.webp";
import { useLang, type Bi } from "@/lib/i18n";

// Split at the compound/pause boundaries so each line fits beside the Devi.
// In English the same Sanskrit verse is shown in Roman letters, so it can be
// read aloud by those who do not read Devanagari.
const mantra = {
  hi: ["शरणागतदीनार्त", "परित्राणपरायणे।", "सर्वस्यार्तिहरे देवि", "नारायणि नमोऽस्तु ते॥"],
  en: [
    "Sharanagata Deenarta",
    "Paritrana Parayane ।",
    "Sarvasyarti Hare Devi",
    "Narayani Namostute ॥",
  ],
};

// The meaning of the verse.
const anuvaad: Bi = {
  hi: "जो शरण में आए दीन-दुखियों की रक्षा में सदा तत्पर रहती हैं और सबकी पीड़ा हर लेती हैं, उन देवी नारायणी को नमस्कार है।",
  en: "Salutations to Devi Narayani, ever ready to protect the humble and the afflicted who seek her refuge, and who takes away the suffering of all.",
};

// --------------------------------------------------------------------------
// Desktop (lg+): full-bleed 16:9 image, Devi on the right, mantra on the
// left over a soft red wash.
// Mobile/tablet: Devi on top; the photo fades into a deep crimson backdrop,
// lit from above like a soft spotlight, and the mantra rises over it.
// --------------------------------------------------------------------------
export function Hero() {
  const { lang, t, pick } = useLang();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#4a0306] lg:bg-[#3f100b] text-white lg:aspect-[16/9] lg:max-h-svh lg:w-full"
    >
      {/* mobile/tablet: crimson backdrop, brightest just behind the mantra */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_78%_34%_at_56%_47%,#bc1e27_0%,#a9070f_38%,rgba(150,5,12,0)_78%),linear-gradient(180deg,rgba(40,2,4,0)_50%,rgba(40,2,4,0.5)_100%),linear-gradient(90deg,#6c070b_0%,#8d050a_30%,#8a050a_55%,#5c0306_82%,#470304_100%)] lg:hidden"
      />

      <h1 className="sr-only">
        {t("माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन", "Maa Pitambara Bagalamukhi Temple, Ujjain")}
      </h1>

      {/* ------------------------------ IMAGE ------------------------------ */}
      <div className="relative aspect-[3/4] w-full sm:aspect-[5/4] lg:absolute lg:inset-0 lg:aspect-auto">
        <img
          src={maaHero}
          alt={t("माँ पीताम्बरा बगलामुखी", "Maa Pitambara Bagalamukhi")}
          className="h-full w-full object-cover object-[86%_50%] [mask-image:linear-gradient(0deg,transparent_0%,rgba(0,0,0,0.12)_20%,rgba(0,0,0,0.55)_36%,#000_54%)] sm:object-right lg:[mask-image:none]"
          width={1672}
          height={941}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />

        {/* desktop: soft red wash on the text side */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(84,16,11,0.86)_0%,rgba(104,24,16,0.68)_30%,rgba(116,32,20,0.3)_44%,rgba(116,32,20,0)_56%)] lg:block" />

        {/* top shade so the transparent navbar stays readable */}
        <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(20,8,5,0.55)_0%,rgba(20,8,5,0)_100%)]" />
      </div>

      {/* ------------------------------ MANTRA ----------------------------- */}
      <div className="relative z-10 -mt-[46vw] px-5 pb-16 sm:-mt-[18vw] sm:px-10 lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:flex lg:w-[50%] lg:flex-col lg:justify-center lg:px-0 lg:pb-0 lg:pl-[6vw] lg:pt-[4vw]">
        <p
          lang={lang === "en" ? "sa-Latn" : "sa"}
          className={`animate-hero-rise font-royal font-extrabold text-white [text-shadow:0_2px_18px_rgba(40,8,4,0.55),0_0_42px_rgba(255,214,140,0.25)] ${
            lang === "en"
              ? "text-[clamp(1.6rem,7.4vw,2.7rem)] leading-[1.32] lg:text-[3.15vw]"
              : "text-[clamp(1.9rem,9.6vw,3.25rem)] leading-[1.28] lg:text-[4.2vw]"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          {mantra[lang].map((line) => (
            <span key={line} className="block whitespace-nowrap">
              {line}
            </span>
          ))}
        </p>

        <div
          className="animate-hero-rise gold-divider mt-6 w-32 lg:mt-[2vw] lg:w-[11vw]"
          style={{ animationDelay: "0.5s" }}
        />

        <p
          className="animate-hero-rise mt-5 max-w-xl font-royal text-lg font-medium leading-relaxed text-white/90 [text-shadow:0_1px_10px_rgba(40,8,4,0.5)] sm:text-xl lg:mt-[1.8vw] lg:max-w-[36vw] lg:text-[clamp(1.05rem,1.55vw,1.9rem)]"
          style={{ animationDelay: "0.7s" }}
        >
          {pick(anuvaad)}
        </p>
      </div>
    </section>
  );
}
