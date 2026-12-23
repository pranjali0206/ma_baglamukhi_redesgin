import type { Bi } from "@/lib/lang";
import credits from "./puja-photo-credits.json";
import { pujaContent } from "./puja-content";
import type { PujaContent } from "./puja-types";

// --------------------------------------------------------------------------
// Every pooja the temple offers, in one place.
//
//   Rate (₹) .......... `price` in the lists below
//   Photo ............. src/assets/poojas/<slug>.webp (any jpg/png/webp/avif)
//   Text .............. src/data/puja-content.ts
//   Group on /puja .... `pujaGroups`
//
// Each pooja has its own page at /puja/<slug>.
// --------------------------------------------------------------------------

export type Puja = PujaContent & {
  slug: string;
  /** Dakshina in rupees. */
  price: number;
  /** Photo URL, or undefined when the photo file is missing. */
  photo?: string;
  /** Credit line to show under the photo, when its licence asks for one. */
  photoCredit?: string;
};

/** Rates in rupees, by slug. */
const prices: Record<string, number> = {
  // homepage poojas
  "manokamna-havan": 3300,
  "chola-arpan": 2100,
  "baglamukhi-mantra-jaap": 2100,
  "pitambara-shringar": 2100,
  "navratri-anushthan": 11000,
  "deep-daan": 1100,

  // core sadhanas
  "bagalamukhi-divya-mahayagya": 11000,
  "vishisht-bagalamukhi-anushthan": 5100,
  "siddha-mahamantra-jaap": 3300,
  // victory and removal of obstacles
  "court-case-vijay-puja": 5100,
  "vyavsay-vriddhi-puja": 3300,
  "tantra-badha-nivaran": 5100,
  // health and family
  "mahamrityunjaya-jaap": 11000,
  rudrabhishek: 2100,
  "santan-prapti-puja": 5100,
  // doshas
  "kaal-sarp-dosh-shanti": 3300,
  "pitru-dosh-nivaran": 5100,
  "lakshmi-vishkanya-dosh-nivaran": 7100,
  // graha shanti
  "navagraha-shanti": 5100,
  "shani-peeda-nivaran": 2100,
  "rahu-ketu-shanti": 3300,
  // tantra and shakti
  "dash-mahavidya-sadhana": 11000,
  "shatru-badha-nashak": 7100,
  "devi-shakti-sadhana": 7100,
  // wealth and business
  "mahalakshmi-dhan-prapti": 5100,
  "vyapar-vriddhi-safalta": 3300,
  "rin-mukti-mahayagya": 5100,
  // vedic mahayagyas
  "mahamrityunjaya-mahanushthan": 21000,
  "durga-saptashati-chandi": 7100,
  "vedic-havan-agnihotra": 2100,
};

export type PujaGroup = { heading: Bi; intro?: Bi; slugs: string[] };

/** The groups on the /puja page, in order. */
export const pujaGroups: PujaGroup[] = [
  {
    heading: { hi: "पूजा एवं अनुष्ठान", en: "Poojas & Offerings" },
    slugs: [
      "manokamna-havan",
      "chola-arpan",
      "baglamukhi-mantra-jaap",
      "pitambara-shringar",
      "navratri-anushthan",
      "deep-daan",
    ],
  },
  {
    heading: { hi: "माँ बगलामुखी की मूल साधनाएँ", en: "The Core Sadhanas of Maa Bagalamukhi" },
    intro: {
      hi: "माँ पीताम्बरा की दिव्य आराधना से जुड़ी प्राचीन एवं सिद्ध पूजाएँ।",
      en: "Ancient, time-proven pujas devoted to the divine worship of Maa Pitambara.",
    },
    slugs: [
      "bagalamukhi-divya-mahayagya",
      "vishisht-bagalamukhi-anushthan",
      "siddha-mahamantra-jaap",
    ],
  },
  {
    heading: { hi: "विजय एवं बाधा निवारण", en: "Victory and Removal of Obstacles" },
    intro: {
      hi: "जीवन संघर्षों, शत्रुओं एवं ग्रह दोषों से रक्षा हेतु विशेष अनुष्ठान।",
      en: "Special rituals for protection from life's struggles, enemies and planetary afflictions.",
    },
    slugs: ["court-case-vijay-puja", "vyavsay-vriddhi-puja", "tantra-badha-nivaran"],
  },
  {
    heading: { hi: "आरोग्य एवं पारिवारिक सुख", en: "Health and Family Happiness" },
    intro: {
      hi: "स्वास्थ्य, विवाह एवं संतान सुख हेतु दिव्य वैदिक अनुष्ठान।",
      en: "Divine Vedic rituals for health, marriage and the blessing of children.",
    },
    slugs: ["mahamrityunjaya-jaap", "rudrabhishek", "santan-prapti-puja"],
  },
  {
    heading: { hi: "दोष निवारण महाअनुष्ठान", en: "Great Rituals for Removing Doshas" },
    intro: {
      hi: "जीवन में उपस्थित ग्रह, पितृ, तांत्रिक एवं अदृश्य बाधाओं की शांति हेतु सिद्ध एवं दिव्य अनुष्ठान।",
      en: "Proven, divine rituals to pacify the planetary, ancestral, tantric and unseen obstacles in one's life.",
    },
    slugs: ["kaal-sarp-dosh-shanti", "pitru-dosh-nivaran", "lakshmi-vishkanya-dosh-nivaran"],
  },
  {
    heading: {
      hi: "ग्रह शांति एवं ज्योतिषीय महाअनुष्ठान",
      en: "Graha Shanti and Great Astrological Rituals",
    },
    intro: {
      hi: "ग्रह पीड़ा, महादशा, अशुभ योग एवं ज्योतिषीय दोषों की शांति हेतु सिद्ध वैदिक एवं तांत्रिक साधनाएँ।",
      en: "Proven Vedic and Tantric sadhanas to pacify planetary afflictions, difficult mahadashas, inauspicious yogas and astrological doshas.",
    },
    slugs: ["navagraha-shanti", "shani-peeda-nivaran", "rahu-ketu-shanti"],
  },
  {
    heading: { hi: "तंत्र एवं शक्ति महाअनुष्ठान", en: "Great Rituals of Tantra and Shakti" },
    intro: {
      hi: "माँ पीताम्बरा बगलामुखी की सिद्ध तांत्रिक शक्तियों, गुप्त साधनाओं एवं दिव्य ऊर्जा से जुड़ी विशेष अनुष्ठान प्रक्रियाएँ।",
      en: "Special rituals connected with the proven Tantric powers, secret sadhanas and divine energy of Maa Pitambara Bagalamukhi.",
    },
    slugs: ["dash-mahavidya-sadhana", "shatru-badha-nashak", "devi-shakti-sadhana"],
  },
  {
    heading: {
      hi: "धन, व्यापार एवं समृद्धि महाअनुष्ठान",
      en: "Great Rituals for Wealth, Business and Prosperity",
    },
    intro: {
      hi: "धन प्राप्ति, व्यापार वृद्धि, आर्थिक उन्नति एवं समृद्ध जीवन हेतु सिद्ध वैदिक एवं तांत्रिक साधनाएँ।",
      en: "Proven Vedic and Tantric sadhanas for wealth, business growth, financial progress and a prosperous life.",
    },
    slugs: ["mahalakshmi-dhan-prapti", "vyapar-vriddhi-safalta", "rin-mukti-mahayagya"],
  },
  {
    heading: {
      hi: "विशेष वैदिक महायज्ञ एवं दिव्य हवन",
      en: "Special Vedic Mahayagyas and Divine Havans",
    },
    intro: {
      hi: "प्राचीन वैदिक परंपराओं, दिव्य मंत्रों एवं सिद्ध अनुष्ठान विधियों से संपन्न विशेष यज्ञ, पाठ एवं अग्निहोत्र साधनाएँ।",
      en: "Special Yagyas, sacred recitations and Agnihotra sadhanas, performed in the ancient Vedic tradition with divine mantras and time-proven methods.",
    },
    slugs: ["mahamrityunjaya-mahanushthan", "durga-saptashati-chandi", "vedic-havan-agnihotra"],
  },
];

const photos = import.meta.glob<string>("/src/assets/poojas/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
});

const photoFor = (slug: string) =>
  Object.entries(photos).find(([path]) =>
    new RegExp(`/${slug}\\.(jpe?g|png|webp|avif)$`).test(path),
  )?.[1];

type Credit = { author: string; license: string; source: string; attributionRequired: boolean };

const creditFor = (slug: string) => {
  const c = (credits as Record<string, Credit>)[slug];
  return c?.attributionRequired ? `${c.author} · ${c.license} · ${c.source}` : undefined;
};

export const pujas: Puja[] = pujaGroups
  .flatMap((group) => group.slugs)
  .map((slug) => ({
    ...pujaContent[slug],
    slug,
    price: prices[slug],
    photo: photoFor(slug),
    photoCredit: creditFor(slug),
  }));

export const getPuja = (slug: string) => pujas.find((p) => p.slug === slug);

/** The group a pooja belongs to. */
export const groupOf = (slug: string) => pujaGroups.find((g) => g.slugs.includes(slug));

/** "₹ 3,300" */
export const formatPrice = (rupees: number) => `₹ ${rupees.toLocaleString("en-IN")}`;
