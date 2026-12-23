import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  Flame,
  HandHeart,
  MapPin,
  Phone,
  ScrollText,
  Sparkles,
  UsersRound,
} from "lucide-react";

import { ParticipateDialog } from "@/components/puja/ParticipateDialog";
import { PujaTile } from "@/components/puja/PujaTile";
import { svgUrl, toranTile } from "@/components/temple/ornament-tiles";
import { CornerMandala, LotusDivider, PoojaIcon } from "@/components/temple/ornaments";
import { formatPrice, getPuja, groupOf, pujas, type Puja } from "@/data/pujas";
import { useLang } from "@/lib/i18n";

// One page per pooja: /puja/<slug>. Content comes from src/data/pujas.ts.
export const Route = createFileRoute("/puja_/$slug")({
  loader: ({ params }) => {
    if (!getPuja(params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const puja = getPuja(params.slug);
    if (!puja) return {};
    return {
      meta: [
        { title: `${puja.title.hi} · माँ पीताम्बरा बगलामुखी मंदिर, उज्जैन` },
        { name: "description", content: puja.about.hi },
        { property: "og:title", content: `${puja.title.hi} · माँ पीताम्बरा बगलामुखी मंदिर` },
        { property: "og:description", content: puja.tagline.hi },
      ],
    };
  },
  component: PujaPage,
});

const TEMPLE_PHONE = "+917770068415";

const paragraph = "font-['EB_Garamond','Tiro_Devanagari_Hindi',serif] text-[#4A3426]";

function SectionHeading({ hi, en, center = false }: { hi: string; en: string; center?: boolean }) {
  const { lang, t } = useLang();
  return (
    <h2
      className={`text-[#5A1A14] ${center ? "text-center" : ""} ${
        lang === "en"
          ? "font-display text-[2.1rem] font-semibold leading-[1.15] sm:text-[2.5rem]"
          : "font-hindi text-[2.1rem] leading-[1.35] sm:text-[2.5rem]"
      }`}
    >
      {t(hi, en)}
    </h2>
  );
}

function ParticipateButton({ puja, className = "" }: { puja: Puja; className?: string }) {
  const { t } = useLang();
  return (
    <ParticipateDialog
      puja={puja}
      trigger={
        <button
          type="button"
          className={`inline-flex items-center justify-center gap-3 rounded-full bg-[linear-gradient(180deg,#B72A20,#911A13)] px-9 py-[18px] text-[20px] font-semibold tracking-wide text-[#FFF6E3] shadow-[0_18px_34px_-16px_rgba(130,25,15,0.95),inset_0_1px_0_rgba(255,220,180,0.35)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3231B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF3E2] motion-reduce:hover:translate-y-0 ${className}`}
        >
          <HandHeart className="h-6 w-6" aria-hidden="true" />
          {t("पूजा में भाग लें", "Participate")}
        </button>
      }
    />
  );
}

function PujaPage() {
  const { slug } = Route.useParams();
  const puja = getPuja(slug)!;
  const group = groupOf(slug);
  const { lang, t, pick } = useLang();

  const related = [
    ...(group?.slugs ?? []).filter((s) => s !== slug),
    ...pujas.map((p) => p.slug).filter((s) => s !== slug && !group?.slugs.includes(s)),
  ]
    .slice(0, 3)
    .map((s) => getPuja(s)!);

  const facts = [
    { icon: Clock, text: pick(puja.duration) },
    { icon: MapPin, text: t("उज्जैन, मध्य प्रदेश", "Ujjain, Madhya Pradesh") },
    { icon: UsersRound, text: t("मंदिर में या दूर से", "At the temple or from afar") },
  ];

  const promises = [
    {
      icon: ScrollText,
      text: t("आपके नाम एवं गोत्र के साथ संकल्प", "Sankalp in your name and gotra"),
    },
    {
      icon: Flame,
      text: t(
        "मंदिर के अनुभवी आचार्यों द्वारा वैदिक विधि से",
        "By the temple's experienced acharyas, by Vedic rites",
      ),
    },
    {
      icon: UsersRound,
      text: t(
        "मंदिर में उपस्थित होकर या दूर से जुड़ें",
        "Join in person at the temple or from afar",
      ),
    },
  ];

  return (
    <div className="relative isolate overflow-hidden bg-[#FBF3E2] text-[#4A3426]">
      {/* deep band behind the fixed navbar, so its light links stay readable */}
      <div aria-hidden="true" className="h-20 bg-[#3f100b]" />

      {/* ------------------------------- HERO ------------------------------- */}
      <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFF6E0_0%,#F8E7C2_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_22%_45%,rgba(255,214,120,0.45),transparent_70%),radial-gradient(ellipse_45%_50%_at_90%_10%,rgba(255,236,190,0.9),transparent_70%)]" />
          <CornerMandala className="absolute -right-10 -top-10 h-56 w-56 opacity-[0.12] md:h-80 md:w-80" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-repeat-x opacity-[0.35]"
          style={{ backgroundImage: svgUrl(toranTile), backgroundSize: "auto 40px" }}
        />

        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          {/* breadcrumb */}
          <nav
            aria-label={t("आप यहाँ हैं", "Breadcrumb")}
            className="text-[15px] text-[#7A5A44] lg:col-span-2 lg:-mb-6"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link to="/" className="hover:text-[#A3231B] hover:underline">
                  {t("मुख्य", "Home")}
                </Link>
              </li>
              <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
              <li>
                <Link to="/puja" className="hover:text-[#A3231B] hover:underline">
                  {t("पूजा", "Poojas")}
                </Link>
              </li>
              <ChevronRight className="h-4 w-4 opacity-60" aria-hidden="true" />
              <li aria-current="page" className="font-semibold text-[#5A1A14]">
                {pick(puja.title)}
              </li>
            </ol>
          </nav>

          {/* photo in a temple arch */}
          <figure className="mx-auto w-full max-w-[460px] lg:max-w-none">
            <div className="relative rounded-t-[999px] rounded-b-[1.5rem] bg-[linear-gradient(160deg,#F3D58C,#C9963F)] p-[6px] shadow-[0_40px_70px_-40px_rgba(110,55,15,0.8)]">
              <div className="relative aspect-[6/7] overflow-hidden rounded-t-[999px] rounded-b-[1.2rem] bg-[radial-gradient(circle_at_50%_40%,#F2D08A,#D9A752_60%,#B9853A)]">
                {puja.photo ? (
                  <img
                    src={puja.photo}
                    alt={pick(puja.title)}
                    width={800}
                    height={933}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center">
                    <PoojaIcon name="diya" className="w-[40%] text-[#FFF3D6]/90" />
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[1.2rem] shadow-[inset_0_0_0_1px_rgba(255,240,200,0.6)]" />
              </div>
            </div>
            {puja.photoCredit && (
              <figcaption className="mt-2 text-center text-xs text-[#8A6E58]">
                {t("चित्र", "Photo")}: {puja.photoCredit}
              </figcaption>
            )}
          </figure>

          {/* text */}
          <div>
            {group && (
              <p className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#B0702A]">
                {pick(group.heading)}
              </p>
            )}
            <h1
              className={`mt-3 text-[#5A1A14] ${
                lang === "en"
                  ? "font-display text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-[1.08]"
                  : "font-hindi text-[clamp(2.4rem,6vw,3.6rem)] leading-[1.3]"
              }`}
            >
              {pick(puja.title)}
            </h1>
            <p
              className={`mt-3 text-[clamp(1.2rem,2.2vw,1.45rem)] leading-snug text-[#8E4A22] ${lang === "en" ? "font-display font-semibold italic" : "font-hindi"}`}
            >
              {pick(puja.tagline)}
            </p>

            <LotusDivider className="my-6 h-auto w-[200px] opacity-80" />

            <p className={`${paragraph} text-[19px] leading-[1.7]`}>{pick(puja.about)}</p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {facts.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 rounded-full border border-[#E4C98F] bg-[#FFFBF0]/80 px-4 py-2 text-[16px] text-[#5C4333]"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[#B8892E]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-5 rounded-[1.4rem] border border-[#E4C98F] bg-[#FFFBF2] p-5 shadow-[0_20px_40px_-30px_rgba(110,60,20,0.6)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-[15px] font-semibold uppercase tracking-[0.12em] text-[#9A7A58]">
                  {t("दक्षिणा", "Dakshina")}
                </p>
                <p className="font-display text-[2.6rem] font-bold leading-none text-[#8E1D16]">
                  {formatPrice(puja.price)}
                </p>
              </div>
              <ParticipateButton puja={puja} className="w-full sm:w-auto" />
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[16px] text-[#6B4A36]">
              <a
                href={`tel:${TEMPLE_PHONE}`}
                className="inline-flex items-center gap-2 font-semibold text-[#A3231B] hover:underline"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t("प्रश्न हेतु कॉल करें", "Call with questions")}
              </a>
              {slug === "lakshmi-vishkanya-dosh-nivaran" && (
                <Link
                  to="/vishkanya_puja"
                  className="inline-flex items-center gap-1 font-semibold text-[#A3231B] hover:underline"
                >
                  {t("और जानें", "Learn More")}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------- BENEFITS ----------------------------- */}
      <section className="relative px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <SectionHeading hi="इस पूजा से लाभ" en="Benefits of this Pooja" center />
            <LotusDivider className="mx-auto my-5 h-auto w-[180px] opacity-75" />
            <p className={`${paragraph} text-[19px] leading-[1.7]`}>
              <span className="font-semibold text-[#5A1A14]">
                {t("किन कष्टों हेतु:", "Performed for:")}
              </span>{" "}
              {pick(puja.problem)}
            </p>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {puja.benefits.map((benefit, i) => (
              <li
                key={benefit.en}
                className={`flex gap-4 rounded-[1.25rem] border border-[#EAD3A0] bg-[linear-gradient(180deg,#FFFDF6,#FFF6E3)] p-6 shadow-[0_16px_34px_-28px_rgba(110,60,20,0.6)] ${
                  puja.benefits.length === 4 && i === 3 ? "lg:col-start-2" : ""
                }`}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#FCE3A0,#E0A93F)] text-[#7A3A10] shadow-[0_8px_18px_-10px_rgba(160,100,20,0.9)]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className={`${paragraph} text-[18px] leading-[1.6]`}>{pick(benefit)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------- WHO SHOULD / PROCESS ----------------------- */}
      <section className="relative bg-[linear-gradient(180deg,#F6E4BD_0%,#F3DDB0_100%)] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading hi="किसे करवानी चाहिए" en="Who Should Take Part" />
            <ul className="mt-8 space-y-4">
              {puja.forWhom.map((item) => (
                <li key={item.en} className="flex gap-3.5">
                  <BadgeCheck className="mt-1 h-6 w-6 shrink-0 text-[#A3231B]" aria-hidden="true" />
                  <p className={`${paragraph} text-[19px] leading-[1.6]`}>{pick(item)}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-10 space-y-3 rounded-[1.25rem] border border-[#D9B25A]/60 bg-[#FFF8E8]/80 p-6">
              {promises.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-[17px] text-[#5C4333]">
                  <Icon className="h-5 w-5 shrink-0 text-[#B8892E]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading hi="पूजा विधि" en="How the Pooja is Performed" />
            <p className={`${paragraph} mt-4 text-[18px] leading-[1.6] text-[#6B4A36]`}>
              {pick(puja.how)}
            </p>
            <ol className="relative mt-8 space-y-6 before:absolute before:bottom-3 before:left-[19px] before:top-3 before:w-px before:bg-[#C99A45]/60">
              {puja.process.map((step, i) => (
                <li key={step.en} className="relative flex gap-5">
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-[#C99A45] bg-[#FFF8E8] font-display text-lg font-bold text-[#8E1D16]">
                    {lang === "en" ? i + 1 : "१२३४५६७८९"[i]}
                  </span>
                  <p className={`${paragraph} pt-1.5 text-[18px] leading-[1.6]`}>{pick(step)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* -------------------------------- CTA -------------------------------- */}
      <section className="px-5 py-20 sm:px-8 lg:py-24">
        <div className="relative mx-auto max-w-[900px] overflow-hidden rounded-[2rem] border border-[#E4C98F] bg-[radial-gradient(ellipse_70%_90%_at_50%_0%,#FFF3D2,#FBE6B8_70%,#F5D89C)] px-6 py-12 text-center shadow-[0_30px_60px_-40px_rgba(110,55,15,0.8)] sm:px-12">
          <CornerMandala className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 opacity-[0.13]" />
          <CornerMandala className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rotate-180 opacity-[0.13]" />
          <p
            className={`text-[#5A1A14] ${lang === "en" ? "font-display text-[2rem] font-semibold leading-tight" : "font-hindi text-[2rem] leading-snug"}`}
          >
            {pick(puja.title)}
          </p>
          <p className="mt-2 font-display text-[2.2rem] font-bold text-[#8E1D16]">
            {formatPrice(puja.price)}
          </p>
          <ParticipateButton puja={puja} className="mt-6" />
        </div>
      </section>

      {/* ------------------------------ RELATED ------------------------------ */}
      <section className="border-t border-[#EAD3A0] bg-[#F8EBCB] px-5 pb-24 pt-16 sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading hi="अन्य पूजाएँ" en="Other Poojas" />
            <Link
              to="/puja"
              className="inline-flex items-center gap-1 text-[17px] font-semibold text-[#A3231B] hover:underline"
            >
              {t("सभी पूजा देखें", "Explore All Poojas")}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <PujaTile puja={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
