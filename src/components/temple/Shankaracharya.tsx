import guruji from "@/assets/swami-puja.webp";
import { revealClass, useInView } from "@/hooks/use-in-view";
import { useLang } from "@/lib/i18n";
import { svgUrl } from "./ornament-tiles";

const linen = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0 0.18 0 0 0 0.5 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
);

// --------------------------------------------------------------------------
// Calm portrait section: photo on the left, words on the right, on a soft
// linen-textured page.
// --------------------------------------------------------------------------
export function Shankaracharya() {
  const { ref, shown } = useInView<HTMLElement>(0.2);
  const { t } = useLang();

  return (
    <section
      ref={ref}
      id="guruji"
      data-shown={shown}
      aria-labelledby="guruji-heading"
      className="group/reveal relative isolate overflow-hidden bg-[#FAF6EE] py-20 text-[#4A3426] lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.1] mix-blend-multiply"
        style={{ backgroundImage: linen }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:px-10">
        {/* -------------------------------- photo -------------------------------- */}
        <figure className={`relative mx-auto w-full max-w-[420px] ${revealClass}`}>
          <div className="relative">
            {/* thin gold frame offset behind the photo */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 left-4 top-4 border border-[#B8892E]/50"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#3A2A20] shadow-[0_24px_50px_-24px_rgba(60,30,10,0.55)]">
              <img
                src={guruji}
                alt={t(
                  "स्वामी श्री विजयानंद पुरी जी महाराज",
                  "Swami Shri Vijayanand Puri Ji Maharaj",
                )}
                width={780}
                height={1040}
                loading="lazy"
                decoding="async"
                className="h-full w-full scale-[1.08] object-cover object-[55%_60%] transition-transform duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[shown=true]/reveal:scale-100 motion-reduce:scale-100 motion-reduce:transition-none"
              />
            </div>
          </div>
          <figcaption className="relative mt-8 font-royal text-sm text-[#7A5A3A]">
            {t("श्री पंचायती महानिर्वाणी अखाड़ा", "Shri Panchayati Mahanirvani Akhada")}
          </figcaption>
        </figure>

        {/* -------------------------------- words -------------------------------- */}
        <div>
          <p
            className={`font-royal text-sm font-medium text-[#9A6618] sm:text-base ${revealClass}`}
            style={{ transitionDelay: "200ms" }}
          >
            {t("आध्यात्मिक नेतृत्व", "Spiritual Guidance")}
          </p>

          <div
            className={`mt-2 flex items-center gap-4 ${revealClass}`}
            style={{ transitionDelay: "350ms" }}
          >
            <h2
              id="guruji-heading"
              className="font-royal text-[2.1rem] font-medium leading-tight text-[#D9822B] sm:text-[2.6rem]"
            >
              {t("संत परिचय", "About Guruji")}
            </h2>
            <span aria-hidden="true" className="h-px w-24 bg-[#D9822B]/70 sm:w-28" />
          </div>

          <div className={`mt-6 ${revealClass}`} style={{ transitionDelay: "500ms" }}>
            <p className="font-royal text-base font-medium text-[#9A6618]">
              {t("परम पूज्य संत", "The Revered Saint")}
            </p>
            <h3 className="mt-1 font-royal text-[1.7rem] font-bold leading-snug text-[#3B1410] sm:text-[2rem]">
              {t("स्वामी श्री विजयानंद पुरी जी महाराज", "Swami Shri Vijayanand Puri Ji Maharaj")}
            </h3>
          </div>

          <blockquote
            className={`mt-7 border-l-[3px] border-[#A3231B]/70 pl-5 ${revealClass}`}
            style={{ transitionDelay: "650ms" }}
          >
            <p className="font-royal text-lg font-medium italic leading-relaxed text-[#5A1A14] sm:text-xl">
              {t(
                "साधना केवल अनुष्ठान नहीं, बल्कि आत्मा को दिव्यता से जोड़ने का मार्ग है। माँ बगलामुखी की कृपा से प्रत्येक साधक के जीवन में शक्ति, शांति एवं विजय का प्रकाश प्रकट हो।",
                "Sadhana is not ritual alone; it is the path that joins the soul to the divine. By the grace of Maa Bagalamukhi, may the light of strength, peace and victory shine in the life of every seeker.",
              )}
            </p>
          </blockquote>

          <div
            className={`mt-7 space-y-4 font-royal text-[1.05rem] leading-[1.85] text-[#4A3426] sm:text-lg ${revealClass}`}
            style={{ transitionDelay: "800ms" }}
          >
            <p>
              {t(
                "परम पूज्य संत स्वामी श्री विजयानंद पुरी जी महाराज, श्री पंचायती महानिर्वाणी अखाड़ा की दिव्य गुरु परंपरा से जुड़े एक श्रद्धेय संत एवं साधक हैं। वैदिक एवं तांत्रिक साधनाओं के गहन ज्ञान, माँ बगलामुखी उपासना एवं आध्यात्मिक मार्गदर्शन के लिए भक्तों में विशेष श्रद्धा का केंद्र माने जाते हैं।",
                "The revered saint Swami Shri Vijayanand Puri Ji Maharaj is a venerated saint and sadhak of the divine guru lineage of Shri Panchayati Mahanirvani Akhada. For his deep knowledge of Vedic and Tantric sadhanas, his worship of Maa Bagalamukhi and his spiritual guidance, he is held in special reverence by devotees.",
              )}
            </p>
            <p>
              {t(
                "500+ वार्षिक अनुष्ठान, 8+ सिद्ध पुरोहित एवं 108+ वर्ष परम्परा।",
                "500+ rituals a year, 8+ accomplished priests and a tradition of 108+ years.",
              )}
            </p>
            <p>
              {t(
                "गुरु परंपरा एवं सनातन साधना के संरक्षण हेतु समर्पित महाराज श्री, साधकों को आध्यात्मिक शांति, साधना मार्ग एवं देवी उपासना के माध्यम से जीवन में सकारात्मक ऊर्जा एवं स्थिरता का मार्ग प्रदान करते हैं।",
                "Devoted to preserving the guru tradition and Sanatan sadhana, Maharaj Shri guides seekers towards spiritual peace, the path of sadhana and the worship of the Devi, and through them towards positive energy and steadiness in life.",
              )}
            </p>
            <p>
              {t(
                "श्री पंचायती महानिर्वाणी अखाड़ा भारत की प्राचीन एवं प्रतिष्ठित सनातन संन्यासी परंपराओं में से एक माना जाता है, जिसकी आध्यात्मिक विरासत सदियों से धर्म, साधना एवं सनातन संस्कृति के संरक्षण में समर्पित रही है।",
                "Shri Panchayati Mahanirvani Akhada is regarded as one of India's ancient and most respected Sanatan sannyasi traditions, whose spiritual heritage has for centuries been devoted to preserving dharma, sadhana and Sanatan culture.",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
