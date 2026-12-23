import { Link } from "@tanstack/react-router";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, ChevronLeft, ChevronRight, Crown, Phone, Sparkles } from "lucide-react";

import sanctum from "@/assets/bagalamukhi-poster.webp";
import photo_gallery_1 from "@/assets/photo_gallery_1.webp";
import photo_gallery_2 from "@/assets/photo_gallery_2.webp";
import photo_gallery_3 from "@/assets/photo_gallery_3.webp";
import photo_gallery_4 from "@/assets/photo_gallery_4.webp";
import photo_gallery_5 from "@/assets/photo_gallery_5.webp";
import photo_gallery_6 from "@/assets/photo_gallery_6.webp";
import { PujaTile } from "@/components/puja/PujaTile";
import { friezeTile, svgUrl, toranTile } from "@/components/temple/ornament-tiles";
import { CornerMandala, LotusDivider } from "@/components/temple/ornaments";
import { getPuja, pujaGroups } from "@/data/pujas";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang, type Bi } from "@/lib/i18n";

// --------------------------------------------------------------------------
// /puja: every pooja, grouped, each card opening the pooja's own page.
// Rates, photos and text: src/data/pujas.ts.
// --------------------------------------------------------------------------

const paragraph = "font-['EB_Garamond','Tiro_Devanagari_Hindi',serif] text-[#4A3426]";

const seoPujas: Bi[] = [
  { hi: "कालसर्प दोष पूजा उज्जैन", en: "Kaal Sarp Dosh Puja Ujjain" },
  { hi: "बगलामुखी पूजा उज्जैन", en: "Bagalamukhi Puja Ujjain" },
  { hi: "मंगल दोष निवारण", en: "Mangal Dosh Nivaran" },
  { hi: "नवग्रह शांति पूजा", en: "Navagraha Shanti Puja" },
  { hi: "शत्रु नाशक पूजा", en: "Shatru Nashak Puja" },
  { hi: "पितृ दोष पूजा", en: "Pitru Dosh Puja" },
  { hi: "महामृत्युंजय जाप", en: "Mahamrityunjaya Jaap" },
  { hi: "राहु-केतु शांति", en: "Rahu–Ketu Shanti" },
  { hi: "तंत्र बाधा निवारण", en: "Tantra Badha Nivaran" },
  { hi: "कुंडली दोष निवारण", en: "Kundli Dosh Nivaran" },
  { hi: "व्यापार वृद्धि पूजा", en: "Business Growth Puja" },
  { hi: "धन प्राप्ति पूजा", en: "Dhan Prapti Puja" },
];

const galleryImages = [
  {
    image: photo_gallery_1,
    title: { hi: "माँ बगलामुखी दिव्य महायज्ञ", en: "Maa Bagalamukhi Divine Mahayagya" },
    alt: {
      hi: "माँ बगलामुखी मंदिर उज्जैन का दिव्य श्रृंगार",
      en: "Divine shringar (adornment) at Maa Bagalamukhi Mandir, Ujjain",
    },
  },
  {
    image: photo_gallery_2,
    title: { hi: "विशेष हवन एवं अनुष्ठान", en: "Special Havan and Anushthan" },
    alt: { hi: "बगलामुखी महाहवन उज्जैन", en: "Bagalamukhi Maha Havan, Ujjain" },
  },
  {
    image: photo_gallery_3,
    title: { hi: "माँ का अलौकिक दरबार", en: "The Mother's Divine Darbar" },
    alt: { hi: "माँ पीताम्बरा बगलामुखी दरबार", en: "The darbar of Maa Pitambara Bagalamukhi" },
  },
  {
    image: photo_gallery_4,
    title: { hi: "रात्रि दिव्य आरती", en: "Divine Night Aarti" },
    alt: { hi: "उज्जैन मंदिर रात्रि आरती", en: "Night aarti at the temple in Ujjain" },
  },
  {
    image: photo_gallery_5,
    title: { hi: "तांत्रिक साधना एवं पूजा", en: "Tantric Sadhana and Puja" },
    alt: { hi: "बगलामुखी तांत्रिक साधना", en: "Bagalamukhi Tantric sadhana" },
  },
  {
    image: photo_gallery_6,
    title: { hi: "माँ पीताम्बरा का अलौकिक स्वरूप", en: "The Divine Form of Maa Pitambara" },
    alt: { hi: "बगलामुखी तांत्रिक साधना", en: "Bagalamukhi Tantric sadhana" },
  },
];

const heading = (lang: "hi" | "en") =>
  lang === "en" ? "font-display font-semibold leading-[1.12]" : "font-hindi leading-[1.35]";

/* ------------------------------------------------------------------------ */

function Hero() {
  const { lang, t } = useLang();

  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FFF6E0_0%,#F8E5BC_100%)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_75%_50%,rgba(255,206,110,0.55),transparent_70%),radial-gradient(ellipse_40%_50%_at_10%_10%,rgba(255,240,205,0.95),transparent_70%)]" />
        <CornerMandala className="absolute left-0 top-0 h-48 w-48 opacity-[0.12] md:h-72 md:w-72" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-repeat-x opacity-[0.35]"
        style={{ backgroundImage: svgUrl(toranTile), backgroundSize: "auto 40px" }}
      />

      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#E1BF7A] bg-[#FFF8E6] px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.28em] text-[#9A5A1E]">
            <Sparkles className="h-4 w-4 text-[#C99A45]" aria-hidden="true" />
            The Sacred Rituals
          </p>

          <h1 className={`mt-7 text-[#5A1A14] ${heading(lang)} text-[clamp(2.8rem,7vw,5.2rem)]`}>
            {t(
              <>
                समस्त पूजा , हवन
                <br />
                एवं अनुष्ठान
              </>,
              <>
                All Pujas, Havans
                <br />& Rituals
              </>,
            )}
          </h1>

          <LotusDivider className="mx-auto my-7 h-auto w-[220px] opacity-80 lg:mx-0" />

          <p
            className={`${paragraph} mx-auto max-w-2xl text-[clamp(1.15rem,1.8vw,1.4rem)] leading-[1.65] lg:mx-0`}
          >
            {t(
              "माँ पीताम्बरा बगलामुखी मंदिर में संपन्न होने वाले दिव्य अनुष्ठान, महायज्ञ, हवन एवं विशेष साधनाएँ।",
              "The divine rituals, Mahayagyas, Havans and special sadhanas performed at Maa Pitambara Bagalamukhi Mandir.",
            )}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#all-poojas"
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#B72A20,#911A13)] px-8 py-4 text-[18px] font-semibold text-[#FFF6E3] shadow-[0_16px_30px_-16px_rgba(130,25,15,0.95)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              {t("सभी पूजा देखें", "Explore All Poojas")}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <Link
              to="/vishkanya_puja"
              className="inline-flex items-center gap-2 rounded-full border border-[#C99A45] bg-[#FFF8E6] px-7 py-4 text-[17px] font-semibold text-[#6E2A12] transition hover:bg-[#FCEBC4]"
            >
              {t("लक्ष्मी विषकन्या दोष निवारण महापूजा", "Lakshmi Vishkanya Dosh Nivaran Mahapuja")}
            </Link>
          </div>
        </div>

        {/* Maa in a temple arch */}
        <figure className="relative mx-auto w-full max-w-[400px]">
          <div
            aria-hidden="true"
            className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(255,214,120,0.75),rgba(255,214,120,0)_68%)] blur-md"
          />
          <div className="rounded-t-[999px] rounded-b-[1.6rem] bg-[linear-gradient(160deg,#F7DC97,#C48E37)] p-[7px] shadow-[0_44px_80px_-44px_rgba(110,55,15,0.9)]">
            <img
              src={sanctum}
              alt={t("माँ पीताम्बरा बगलामुखी", "Maa Pitambara Bagalamukhi")}
              width={1054}
              height={1492}
              fetchPriority="high"
              decoding="async"
              className="aspect-[5/7] w-full rounded-t-[999px] rounded-b-[1.3rem] object-cover object-top"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

function Marquee() {
  const { pick } = useLang();
  return (
    <div className="relative overflow-hidden border-y border-[#E4C98F] bg-[#FDF1D4] py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#FDF1D4] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#FDF1D4] to-transparent" />
      <div className="flex w-max animate-[puja-marquee_40s_linear_infinite] items-center gap-4 whitespace-nowrap motion-reduce:animate-none">
        {[...seoPujas, ...seoPujas].map((text, i) => (
          <span
            key={i}
            aria-hidden={i >= seoPujas.length}
            className="flex items-center gap-3 rounded-full border border-[#E7CB8D] bg-[#FFFAEE] px-5 py-2 text-[17px] text-[#6E2A12]"
          >
            <Sparkles className="h-4 w-4 text-[#C99A45]" aria-hidden="true" />
            {pick(text)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Group({ index }: { index: number }) {
  const group = pujaGroups[index];
  const { lang, pick } = useLang();
  const { ref, shown } = useInView<HTMLDivElement>(0.15);

  return (
    <section
      aria-labelledby={`group-${index}`}
      className={index % 2 ? "bg-[#F8EACB]" : "bg-[#FBF3E2]"}
    >
      <div
        ref={ref}
        data-shown={shown}
        className="group/reveal mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className={`mx-auto max-w-3xl text-center ${revealClass}`}>
          <h2
            id={`group-${index}`}
            className={`text-[#5A1A14] ${heading(lang)} text-[clamp(2rem,4vw,2.9rem)]`}
          >
            {pick(group.heading)}
          </h2>
          <LotusDivider className="mx-auto my-5 h-auto w-[170px] opacity-75" />
          {group.intro && (
            <p className={`${paragraph} text-[19px] leading-[1.65]`}>{pick(group.intro)}</p>
          )}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {group.slugs.map((slug) => {
            const puja = getPuja(slug);
            return puja ? (
              <li key={slug}>
                <PujaTile puja={puja} />
              </li>
            ) : null;
          })}
        </ul>
      </div>
    </section>
  );
}

function Gallery() {
  const { lang, t, pick } = useLang();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 4500, stopOnInteraction: false }),
  ]);

  const arrow =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#E1BF7A] bg-[#FFF8E6]/95 text-[#6E2A12] shadow-[0_12px_24px_-14px_rgba(90,40,10,0.8)] transition hover:bg-[#FCEBC4] md:grid";

  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#FBF3E2,#F6E2B6)] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.32em] text-[#9A5A1E]">
          Divine Gallery
        </p>
        <h2 className={`mt-4 text-[#5A1A14] ${heading(lang)} text-[clamp(2.2rem,5vw,3.4rem)]`}>
          {t("दिव्य दर्शन", "Divine Darshan")}
        </h2>
        <LotusDivider className="mx-auto my-5 h-auto w-[170px] opacity-75" />
        <p className={`${paragraph} text-[19px] leading-[1.65]`}>
          {t(
            "माँ पीताम्बरा बगलामुखी मंदिर के दिव्य अनुष्ठान, आरती, साधना एवं आध्यात्मिक वातावरण के अलौकिक दृश्य।",
            "Sacred glimpses of the divine rituals, aartis, sadhanas and spiritual atmosphere of Maa Pitambara Bagalamukhi Mandir.",
          )}
        </p>
      </div>

      <div className="relative mx-auto mt-12 max-w-[1400px]">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          aria-label={t("पिछला चित्र", "Previous photo")}
          className={`${arrow} left-4`}
        >
          <ChevronLeft className="h-6 w-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          aria-label={t("अगला चित्र", "Next photo")}
          className={`${arrow} right-4`}
        >
          <ChevronRight className="h-6 w-6" aria-hidden="true" />
        </button>

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {galleryImages.map((item) => (
              <div
                key={item.title.en}
                className="min-w-0 flex-[0_0_86%] px-3 md:flex-[0_0_58%] xl:flex-[0_0_40%]"
              >
                <figure className="relative overflow-hidden rounded-[1.6rem] border-[5px] border-[#FFF8E6] shadow-[0_28px_50px_-30px_rgba(90,40,10,0.8)]">
                  <img
                    src={item.image}
                    alt={pick(item.alt)}
                    loading="lazy"
                    className="h-[440px] w-full object-cover md:h-[500px]"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(60,20,8,0.78),rgba(60,20,8,0))] px-5 pb-5 pt-16">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8E6]/95 px-4 py-1.5 text-[15px] font-semibold text-[#6E2A12]">
                      <Sparkles className="h-4 w-4 text-[#C99A45]" aria-hidden="true" />
                      {pick(item.title)}
                    </span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Guru() {
  const { lang, t } = useLang();
  return (
    <section className="bg-[#FBF3E2] px-5 py-20 text-center sm:px-8 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-[#E1BF7A] bg-[radial-gradient(circle_at_35%_30%,#FFF1C8,#F1C873)] text-[#7A3A10] shadow-[0_16px_30px_-18px_rgba(160,100,20,0.9)]">
          <Crown className="h-9 w-9" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.32em] text-[#9A5A1E]">
          Divine Guidance
        </p>
        <h2 className={`mt-4 text-[#5A1A14] ${heading(lang)} text-[clamp(2rem,4.4vw,3.1rem)]`}>
          {t(
            <>
              परम पूज्य संत
              <br />
              स्वामी श्री विजयानंद पुरी जी महाराज
            </>,
            <>
              His Holiness
              <br />
              Swami Shri Vijayanand Puri Ji Maharaj
            </>,
          )}
        </h2>
        <p className={`${paragraph} mx-auto mt-6 max-w-2xl text-[20px] leading-[1.65]`}>
          {t(
            "समस्त अनुष्ठान गुरुदेव के दिव्य मार्गदर्शन में सिद्ध विद्वानों एवं योगियों द्वारा संपन्न किए जाते हैं।",
            "Every ritual is performed by accomplished scholars and yogis under the divine guidance of Gurudev.",
          )}
        </p>
      </div>
    </section>
  );
}

function Sankalp() {
  const { lang, t } = useLang();
  return (
    <section className="relative bg-[#F8EACB] px-5 pb-36 pt-16 sm:px-8 md:pb-44">
      <div className="relative mx-auto max-w-[900px] overflow-hidden rounded-[2rem] border border-[#E4C98F] bg-[radial-gradient(ellipse_70%_90%_at_50%_0%,#FFF3D2,#FBE6B8_70%,#F5D89C)] px-6 py-14 text-center shadow-[0_30px_60px_-40px_rgba(110,55,15,0.8)] sm:px-12">
        <CornerMandala className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 opacity-[0.13]" />
        <CornerMandala className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rotate-180 opacity-[0.13]" />
        <p className="text-[13px] font-semibold uppercase tracking-[0.32em] text-[#9A5A1E]">
          Sacred Sankalp
        </p>
        <h2 className={`mt-4 text-[#5A1A14] ${heading(lang)} text-[clamp(2rem,4.4vw,3rem)]`}>
          {t(
            <>
              अपनी पूजा हेतु
              <br />
              संकल्प लें
            </>,
            <>
              Take the Sankalp
              <br />
              for Your Puja
            </>,
          )}
        </h2>
        <p className={`${paragraph} mx-auto mt-6 max-w-xl text-[19px] leading-[1.65]`}>
          {t(
            "अपनी समस्या के अनुसार उचित पूजा का चयन करें एवं माँ बगलामुखी की कृपा प्राप्त करें।",
            "Choose the puja suited to your concern and receive the grace of Maa Bagalamukhi.",
          )}
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+919669401930"
            className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,#B72A20,#911A13)] px-8 py-4 text-[18px] font-semibold text-[#FFF6E3] shadow-[0_16px_30px_-16px_rgba(130,25,15,0.95)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            {t("संपर्क करें", "Contact Us")}
          </a>
          <Link
            to="/donate"
            className="inline-flex items-center gap-2 rounded-full border border-[#C99A45] bg-[#FFF8E6] px-8 py-4 text-[18px] font-semibold text-[#6E2A12] transition hover:bg-[#FCEBC4]"
          >
            {t("धर्मार्थ सहयोग करें", "Offer a Donation")}
          </Link>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[72px] bg-repeat-x opacity-[0.35] md:h-[110px]"
        style={{ backgroundImage: svgUrl(friezeTile), backgroundSize: "auto 100%" }}
      />
    </section>
  );
}

export function PujaListPage() {
  const { lang, t } = useLang();

  return (
    <div className="bg-[#FBF3E2] text-[#4A3426]">
      {/* deep band behind the fixed navbar, so its light links stay readable */}
      <div aria-hidden="true" className="h-20 bg-[#3f100b]" />
      <Hero />
      <Marquee />

      <div id="all-poojas" className="scroll-mt-20">
        <div className="mx-auto max-w-3xl px-5 pt-16 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.32em] text-[#9A5A1E]">
            Sacred Ritual Collection
          </p>
          <p className={`${paragraph} mt-4 text-[19px] leading-[1.65]`}>
            {t(
              "माँ पीताम्बरा बगलामुखी मंदिर में संपन्न होने वाली सभी दिव्य पूजाएँ, हवन, जाप एवं विशेष साधनाएँ।",
              "All the divine pujas, Havans, jaaps and special sadhanas performed at Maa Pitambara Bagalamukhi Mandir.",
            )}
          </p>
        </div>
        {pujaGroups.map((group, i) => (
          <Group key={group.heading.en} index={i} />
        ))}
      </div>

      <Gallery />
      <Guru />
      <Sankalp />
    </div>
  );
}
