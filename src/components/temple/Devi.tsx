import deviPoster from "@/assets/bagalamukhi-poster.webp";
import deviDwar from "@/assets/devi-dwar.webp";
import peetPushp from "@/assets/peet-pushp.webp";
import { goldTextClass, revealClass, useInView } from "@/hooks/use-in-view";
import { useLang } from "@/lib/i18n";
import { svgUrl, yantraTile } from "./ornament-tiles";

// Where the arch opening sits inside devi-dwar.webp (900×1580), in %.
// The Devi photo sits behind the white gate and shows through the opening.
const opening = { left: "21.8%", top: "33.2%", width: "56.8%", height: "56.8%" };

const texture = svgUrl(yantraTile());

const rise = revealClass;
const goldLine = goldTextClass;

export function Devi() {
  const { ref, shown } = useInView<HTMLElement>();
  const { lang, t } = useLang();

  return (
    <section
      ref={ref}
      id="about"
      data-shown={shown}
      aria-labelledby="devi-heading"
      className="group/reveal relative isolate overflow-hidden bg-[radial-gradient(ellipse_80%_70%_at_30%_50%,#8C2318_0%,#6A160F_50%,#450C08_100%)] pb-44 pt-24 text-[#F6EBD6] lg:py-32"
    >
      {/* faint woven yantra texture, cleared around the Devi */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [mask-image:radial-gradient(ellipse_45%_55%_at_30%_50%,transparent_35%,black_80%)] max-lg:[mask-image:radial-gradient(ellipse_70%_35%_at_50%_30%,transparent_35%,black_80%)]"
        style={{ backgroundImage: texture, backgroundSize: "96px 96px" }}
      />

      {/*
        Ambient props, in the Linga Bhairavi manner: they sit only in the empty
        corners, bleed off the edges, and melt into the maroon through soft
        masks: a stem of yellow flowers, bottom-left. It is photographed on
        black, so mix-blend-screen drops the black and keeps its colour.
      */}
      <img
        src={peetPushp}
        alt=""
        aria-hidden="true"
        width={600}
        height={1066}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -bottom-28 -left-[6%] -z-10 w-[clamp(150px,44vw,200px)] rotate-[14deg] opacity-55 mix-blend-screen blur-[0.5px] [mask-image:radial-gradient(ellipse_70%_62%_at_45%_42%,#000_35%,transparent_78%)] lg:-bottom-[10%] lg:-left-[1%] lg:w-[clamp(220px,19vw,320px)] lg:opacity-60"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* ---------------------- the Devi in the white gate ---------------------- */}
        <figure
          className={`relative mx-auto w-[80%] max-w-[340px] lg:w-full lg:max-w-[400px] lg:justify-self-end ${rise}`}
        >
          {/* golden aura */}
          <div
            aria-hidden="true"
            className="animate-breathe absolute left-1/2 top-[58%] -z-10 aspect-square w-[180%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,186,86,0.4)_0%,rgba(242,186,86,0.12)_40%,transparent_66%)]"
          />
          <div className="relative aspect-[900/1580] w-full drop-shadow-[0_28px_40px_rgba(30,4,2,0.55)]">
            <img
              src={deviPoster}
              alt={t("माँ पीताम्बरा बगलामुखी", "Maa Pitambara Bagalamukhi")}
              width={1054}
              height={1492}
              loading="lazy"
              decoding="async"
              className="absolute object-cover object-[50%_58%]"
              style={opening}
            />
            <img
              src={deviDwar}
              alt=""
              aria-hidden="true"
              width={900}
              height={1580}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </figure>

        {/* ---------------------------- the words --------------------------- */}
        <div className="text-center lg:text-left">
          <p
            className={`font-royal text-base font-medium text-[#E7C77A] sm:text-lg ${rise}`}
            style={{ transitionDelay: "500ms" }}
          >
            {t("दस महाविद्याओं में अष्टम", "Eighth of the Ten Mahavidyas")}
          </p>

          <h2
            id="devi-heading"
            // the English name is wider, so it runs a size smaller to keep two lines
            className={`mt-3 font-royal font-extrabold leading-[1.15] ${
              lang === "en" ? "text-[clamp(2.4rem,9vw,3.75rem)]" : "text-[clamp(2.8rem,7vw,5rem)]"
            } ${rise}`}
            style={{ transitionDelay: "750ms" }}
          >
            <span className={goldLine}>{t("माँ पीताम्बरा", "Maa Pitambara")}</span>
            <br />
            <span className={goldLine}>{t("बगलामुखी", "Bagalamukhi")}</span>
          </h2>

          <div
            aria-hidden="true"
            className={`mx-auto mt-6 h-px w-24 bg-[linear-gradient(90deg,transparent,#E7C77A,transparent)] lg:mx-0 lg:bg-[linear-gradient(90deg,#E7C77A,transparent)] ${rise}`}
            style={{ transitionDelay: "1000ms" }}
          />

          <p
            className={`mx-auto mt-7 max-w-md font-royal text-lg font-medium leading-[1.8] text-[#FBF1DC]/90 sm:text-xl lg:mx-0 ${rise}`}
            style={{ transitionDelay: "1200ms" }}
          >
            {t(
              "पीत वस्त्रों में सुशोभित माँ बगलामुखी स्तम्भन की अधिष्ठात्री शक्ति हैं। जो वाणी, विघ्न और शत्रु के हर प्रहार को थाम लेती हैं, वही माँ अपने शरणागत भक्तों को अभय, विजय और अटूट शांति प्रदान करती हैं।",
              "Adorned in yellow, Maa Bagalamukhi is the presiding power of stambhan, the power that holds all things still. She who halts every blow of speech, obstacle and enemy grants the devotees who take refuge in her fearlessness, victory and unshakeable peace.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
