import { createFileRoute, Link } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ChevronDown,
  Sparkles,
  Flame,
  ShieldCheck,
  HeartHandshake,
  Coins,
  Sprout,
  Sun,
  Moon,
  Leaf,
  Orbit,
  ScrollText,
  Brain,
}from "lucide-react";
import dosha from "@/assets/vishkanya-dosha.webp";
import dosha2 from "@/assets/maaPitambraimage_2.webp";
import swamiPuja from "@/assets/swami-puja.webp";
import havan from "@/assets/havan.webp";
import sanctum from "@/assets/maaPitambraimage_2.webp";
import yantra from "@/assets/yantra.webp";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/vishkanya_puja")({
  component: VishkanyaPujaPage,
  head: () => ({
    meta: [
      {
        title:
          "लक्ष्मी विषकन्या दोष निवारण महापूजा — माँ बगलामुखी मंदिर, उज्जैन",
      },
      {
        name: "description",
        content:
          "Discover the sacred Lakshmi Vishkanya Dosh Nivaran Mahapuja — its meaning, the doshas it removes, the rituals involved, and how it is performed only by Param Pujya Sant Swami Shri Vijayanand Puri Ji Maharaj at Maa Baglamukhi Mandir, Ujjain.",
      },
      {
        property: "og:title",
        content: "लक्ष्मी विषकन्या दोष निवारण महापूजा",
      },
      {
        property: "og:description",
        content:
          "A scroll-told story of an ancient remedial mahapuja performed by Sant Swami Shri Vijayanand Puri Ji Maharaj.",
      },
      { property: "og:image", content: dosha },
    ],
  }),
});

/* --------------------------- Embers (CSS) --------------------------- */
function Embers({ count = 22 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const left = (i * 41) % 100;
        const size = 2 + (i % 4);
        const delay = (i * 0.6) % 10;
        const duration = 8 + (i % 8);
        const drift = `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 30))}px`;
        return (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-gold"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              filter: "blur(0.5px)",
              boxShadow: "0 0 8px oklch(0.82 0.14 80 / 0.9)",
              animation: `ember-rise ${duration}s linear ${delay}s infinite`,
              ["--drift" as never]: drift,
            }}
          />
        );
      })}
    </div>
  );
}

function ChapterLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-gold/80">
      <span className="h-px w-10 bg-gold/50" />
      <span className="text-xs uppercase tracking-[0.4em]">{n}</span>
      <span className="font-display italic text-base">{label}</span>
    </div>
  );
}

/* --------------------------- Page --------------------------- */
function VishkanyaPujaPage() {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);
  return (
    <main className="bg-night-radial text-foreground">
      <Intro />
      <ChapterWhat />
      <ChapterProblems />
      <ChapterRitual />
      <ChapterSwami />
      <Closing />
    </main>
  );
}

/* --------------------------- INTRO --------------------------- */
function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 100 });
  const bgY = useTransform(smooth, [0, 1], ["0%", "30%"]);
  const titleY = useTransform(smooth, [0, 1], ["0%", "-30%"]);
  const titleOpacity = useTransform(smooth, [0, 0.7, 1], [1, 1, 0]);
  const yantraRot = useTransform(smooth, [0, 1], [0, 140]);
  const yantraScale = useTransform(smooth, [0, 1], [0.7, 1.15]);
  const { t } = useLang();

  return (
    <section
      ref={ref}
      className="relative h-[120vh] w-full overflow-hidden bg-night-deep"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[10vh] h-[130vh]"
      >
        <img
          src={dosha}
          alt={t("लक्ष्मी विषकन्या दोष निवारण महापूजा", "Lakshmi Vishkanya Dosh Nivaran Mahapuja")}
          className="h-full w-full object-cover opacity-55 blur-[2px] scale-105"
          width={1536}
          height={1024}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-deep/60 via-night-deep/40 to-night-deep" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.07_0.015_30/0.9)_85%)]" />
      </motion.div>

      <motion.img
        src={yantra}
        alt=""
        aria-hidden
        style={{ rotate: yantraRot, scale: yantraScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 -ml-[35vmin] -mt-[35vmin] h-[70vmin] w-[70vmin] opacity-25 mix-blend-screen"
      />

      <Embers count={28} />

      <div className="sticky top-0 flex h-screen flex-col items-center justify-center px-6">
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <ChapterLabel n={t("महापूजा", "Mahapuja")} label="The Sacred Remedy" />
          <h1 className="mt-6 font-deva text-5xl leading-[1.05] sm:text-7xl md:text-[5.5rem] text-gradient-gold">
          {t(
            <>
          <br /> लक्ष्मी विषकन्या
            <br />
            दोष निवारण महापूजा
            </>,
            <>
              <br /> Lakshmi Vishkanya
              <br />
              Dosh Nivaran Mahapuja
            </>,
          )}
          </h1>
          <p className="mt-6 max-w-2xl font-display text-lg italic text-gold-soft/90">
            {t(
              "\"जहाँ माँ की कृपा है, वहाँ कोई दोष नहीं ठहरता।\"",
              "\"Where the Mother's grace abides, no dosh can remain.\"",
            )}
          </p>
          <p className="mt-4 max-w-xl text-base text-foreground/70">
            {t(
              <>
            एक प्राचीन, गुप्त एवं अत्यंत प्रभावशाली अनुष्ठान — जीवन के अदृश्य
            बंधनों को काटने वाला।
              </>,
              <>
                An ancient, closely guarded and profoundly powerful anushthan — one that
                cuts through the unseen bonds that hold a life back.
              </>,
            )}
          </p>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="mt-14 flex flex-col items-center gap-2 text-gold/70"
          >
            <span className="text-[10px] uppercase tracking-[0.4em]">
              {t("scroll · पढ़िए", "scroll · read on")}
            </span>
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------- WHAT IS THIS PUJA --------------------------- */
function ChapterWhat() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 90 });
  const imgScale = useTransform(smooth, [0, 1], [1.2, 1]);
  const imgY = useTransform(smooth, [0, 1], ["-10%", "10%"]);
  const textY = useTransform(smooth, [0, 1], ["20%", "-20%"]);
  const { t } = useLang();

  return (
    <section
      ref={ref}
      className="relative grid min-h-screen grid-cols-1 items-center gap-12 overflow-visible border-t border-gold/10 px-6 py-32 md:grid-cols-2 md:px-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,oklch(0.32_0.12_25/0.4),transparent_60%)]" />

      <motion.div style={{ y: textY }} className="relative order-2 max-w-xl md:order-1">
        <ChapterLabel n={t("अध्याय एक", "Chapter One")} label="What is this Mahapuja" />
        <h2 className="mt-5 font-deva text-4xl sm:text-5xl leading-[1.35] md:leading-[1.5] tracking-[0.01em] text-gradient-gold">
        {t("यह महापूजा क्या है?", "What is this Mahapuja?")}
      </h2>
        <p className="mt-8 font-display text-lg leading-[2.1] md:leading-[2.3] text-foreground/80">
          {t(
            <>
          <span className="text-gold">लक्ष्मी विषकन्या दोष निवारण महापूजा</span>{" "}
          माँ पीताम्बरा बगलामुखी मंदिर में संपन्न होने वाला एक अत्यंत दुर्लभ एवं दिव्य साधना है, जो केवल सिद्ध योगियों एवं गुरु परंपरा के सान्निध्य में संपन्न कराया जाता है।
इस अनुष्ठान की प्रमुख विशेषता “सहस्रधारा पात्र अभिषेक” है, जिसमें प्राचीन बावड़ियों एवं पवित्र कुओं के दिव्य जल से साधक का अभिषेक कर आध्यात्मिक शुद्धिकरण एवं दोष निवारण किया जाता है।

            </>,
            <>
              <span className="text-gold">Lakshmi Vishkanya Dosh Nivaran Mahapuja</span>{" "}
              is one of the rarest and most divine sadhanas performed at Maa Pitambara
              Bagalamukhi Mandir, and it is conducted only in the presence of siddha yogis
              and within the living guru tradition. Its defining rite is the “Sahasradhara
              Patra Abhishek”, in which the seeker is bathed in sacred water drawn from
              ancient stepwells and holy wells, bringing spiritual purification and freedom
              from doshas.
            </>,
          )}
        </p>
        <p className="mt-4 leading-relaxed text-foreground/70">
          {t(
            <>
          शास्त्रों में "विषकन्या दोष" उस ऊर्जा को कहा गया है जो स्पर्श मात्र से
          सम्बन्धों, धन एवं स्वास्थ्य पर विष-तुल्य प्रभाव डालती है। यह महापूजा
          उसी विष को अमृत में परिवर्तित करने का संकल्प है।
            </>,
            <>
              The shastras describe &quot;Vishkanya Dosh&quot; as an energy whose mere touch
              acts like poison on relationships, wealth and health. This Mahapuja is a
              sacred resolve to turn that very poison into amrit, the nectar of life.
            </>,
          )}
        </p>
        <p className="mt-4 leading-relaxed text-foreground/70">
          {t(
            <>
        अनुष्ठान से पूर्व साधक की कुंडली, ग्रह स्थिति एवं दोषों का गहन अध्ययन कर विशेष मंत्र, साधना एवं हवन प्रक्रिया निर्धारित की जाती है।मान्यता है कि यह दिव्य साधना केवल लक्ष्मी विषकन्या दोष ही नहीं, बल्कि मंगल दोष, कालसर्प दोष, पितृ दोष, ऋण दोष एवं अन्य अनेक आध्यात्मिक बाधाओं की शांति हेतु भी अत्यंत प्रभावशाली मानी जाती है।
            </>,
            <>
              Before the anushthan, the seeker&apos;s horoscope, planetary positions and doshas
              are studied in depth, and the mantras, sadhana and havan are set out
              accordingly. This divine sadhana is believed to be deeply effective not only for
              Lakshmi Vishkanya Dosh, but also in bringing peace to Mangal Dosh, Kaal Sarp
              Dosh, Pitru Dosh, Rin (debt) Dosh and many other spiritual obstacles.
            </>,
          )}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Pill icon={<Sparkles className="h-3.5 w-3.5" />} label={t("गुप्त अनुष्ठान", "Esoteric Ritual")} />
          <Pill icon={<Flame className="h-3.5 w-3.5" />} label={t("वैदिक विधि", "Vedic Rites")} />
          <Pill icon={<ShieldCheck className="h-3.5 w-3.5" />} label={t("दोष निवारण", "Dosh Nivaran")} />
        </div>
      </motion.div>

      <motion.div style={{ y: imgY }} className="relative order-1 md:order-2">
        <motion.div
          style={{ scale: imgScale }}
          className="ring-gold relative aspect-[4/5] overflow-hidden rounded-2xl glow-gold"
        >
          <img
            src={dosha2}
            alt={t("माँ लक्ष्मी की दिव्य आभा", "The divine radiance of Maa Lakshmi")}
            className="h-full w-full object-cover"
            loading="lazy"
            width={1536}
            height={1024}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-deep via-transparent to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* --------------------------- PROBLEMS IT SOLVES --------------------------- */
function ChapterProblems() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 90 });
  const bgY = useTransform(smooth, [0, 1], ["10%", "-10%"]);
  const headY = useTransform(smooth, [0, 1], ["30%", "-10%"]);
  const { t } = useLang();

  const problems = [
    {
      icon: <Coins className="h-5 w-5" />,
      title: t(
        "लक्ष्मी कृपा एवं आर्थिक स्थिरता",
        "Lakshmi's Grace & Financial Stability",
      ),
      body: t(
        "धन प्रवाह में वृद्धि, आर्थिक संतुलन एवं जीवन में स्थिरता का अनुभव।",
        "A growing flow of wealth, financial balance and a lasting sense of stability in life.",
      ),
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: t(
        "विषकन्या दोष शांति",
        "Peace from Vishkanya Dosh",
      ),
      body: t(
        "लक्ष्मी विषकन्या दोष से उत्पन्न बाधाओं एवं नकारात्मक प्रभावों की शांति।",
        "Calming the obstacles and negative influences that arise from Lakshmi Vishkanya Dosh.",
      ),
    },
    {
      icon: <Flame className="h-5 w-5" />,
      title: t(
        "मंगल दोष शांति",
        "Mangal Dosh Shanti",
      ),
      body: t(
        "वैवाहिक विलम्ब, कलह एवं मंगल दोष से जुड़ी समस्याओं का निवारण।",
        "Relief from delayed marriage, discord and other troubles linked to Mangal Dosh.",
      ),
    },
    {
      icon: <Orbit className="h-5 w-5" />,
      title: t(
        "कालसर्प दोष निवारण",
        "Kaal Sarp Dosh Nivaran",
      ),
      body: t(
        "ग्रह पीड़ाओं, रुकावटों एवं जीवन में बार-बार आने वाली बाधाओं की शांति।",
        "Easing planetary afflictions, blockages and the obstacles that keep returning in life.",
      ),
    },
    {
      icon: <ScrollText className="h-5 w-5" />,
      title: t(
        "पितृ दोष शांति",
        "Pitru Dosh Shanti",
      ),
      body: t(
        "पूर्वजों से संबंधित दोषों की शांति एवं पारिवारिक संतुलन की प्राप्ति।",
        "Peace for doshas linked to one's ancestors, and harmony within the family.",
      ),
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: t(
        "नागवाली एवं ऋण दोष मुक्ति",
        "Freedom from Nagvali & Rin Dosh",
      ),
      body: t(
        "ऋण, नागवाली दोष एवं जीवन की आर्थिक-अध्यात्मिक बाधाओं से राहत।",
        "Relief from debt, Nagvali Dosh and the financial and spiritual hurdles of life.",
      ),
    },
    {
      icon: <HeartHandshake className="h-5 w-5" />,
      title: t(
        "वैवाहिक एवं पारिवारिक सुख",
        "Marital & Family Happiness",
      ),
      body: t(
        "दांपत्य जीवन में मधुरता, परिवार में शांति एवं संबंधों में सामंजस्य।",
        "Sweetness in married life, peace at home and harmony in relationships.",
      ),
    },
    {
      icon: <Moon className="h-5 w-5" />,
      title: t(
        "नकारात्मक ऊर्जा निवारण",
        "Removal of Negative Energy",
      ),
      body: t(
        "घर एवं जीवन से अशुभ ऊर्जा, भय एवं आध्यात्मिक बाधाओं की शांति।",
        "Clearing inauspicious energy, fear and spiritual obstacles from home and life.",
      ),
    },
    {
      icon: <Brain className="h-5 w-5" />,
      title: t(
        "मानसिक शांति एवं आत्मबल",
        "Peace of Mind & Inner Strength",
      ),
      body: t(
        "मन की स्थिरता, आत्मविश्वास एवं सकारात्मक ऊर्जा में वृद्धि।",
        "A steady mind, greater self-confidence and a rise in positive energy.",
      ),
    },
    {
      icon: <Sun className="h-5 w-5" />,
      title: t(
        "जीवन में स्थिरता एवं सफलता",
        "Stability & Success in Life",
      ),
      body: t(
        "कार्य, व्यवसाय एवं व्यक्तिगत जीवन में निरंतर प्रगति एवं सफलता।",
        "Steady progress and success in work, business and personal life.",
      ),
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden border-t border-gold/10 py-32"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[10vh] h-[120vh] opacity-30"
      >
        <img
          src={havan}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-night-deep/80" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-12">
        <motion.div style={{ y: headY }} className="max-w-2xl">
          <ChapterLabel n={t("अध्याय दो", "Chapter Two")} label="Problems it dissolves" />
          <h2 className="mt-5 font-deva text-4xl leading-[1.5] text-gradient-gold sm:text-5xl">
            {t("यह पूजा कौन - से कष्ट दूर करती है?", "Which Afflictions Does This Puja Remove?")}
          </h2>
          <p className="mt-6 font-display text-lg italic text-foreground/70">
            {t(
              "जब कारण अदृश्य हो — समाधान भी दिव्य ही होता है।",
              "When the cause is unseen, the remedy too must be divine.",
            )}
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <ProblemCard key={p.title} index={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCard({
  icon,
  title,
  body,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: "easeOut" }}
      className="ring-gold group relative rounded-2xl border border-gold/15 bg-night/70 p-6 backdrop-blur-md transition hover:border-gold/40 hover:bg-night/90"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-gold text-night shadow-glow">
        {icon}
      </div>
      <h3 className="mt-5 font-deva text-xl text-gold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-foreground/70">{body}</p>
    </motion.div>
  );
}

/* --------------------------- HOW IT IS PERFORMED --------------------------- */
function ChapterRitual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 90 });
  const imgScale = useTransform(smooth, [0, 1], [1.15, 1]);
  const { t } = useLang();

  const steps = [
    {
      n: t("१", "1"),
      title: t(
        "संकल्प एवं शुद्धि",
        "Sankalp & Shuddhi — Resolve and Purification",
      ),
      body: t(
        "साधक का संकल्प, गोत्र-नाम उच्चारण, गंगाजल एवं पंचगव्य से देह तथा स्थान की शुद्धि।",
        "The seeker takes the sankalp (sacred resolve) and recites their gotra and name; body and space are then purified with Gangajal and Panchgavya.",
      ),
    },
    {
      n: t("२", "2"),
      title: t(
        "गणेश एवं नवग्रह पूजन",
        "Ganesh & Navgraha Pujan",
      ),
      body: t(
        "विघ्नहर्ता गणेश, मातृका, कलश एवं नवग्रहों का आह्वान — अनुष्ठान की नींव।",
        "Invocation of Lord Ganesh, the remover of obstacles, the Matrikas, the Kalash and the nine planets — the foundation of the anushthan.",
      ),
    },
    {
      n: t("३", "3"),
      title: t(
        "माँ बगलामुखी मूल मंत्र जप",
        "Maa Bagalamukhi Mool Mantra Jaap",
      ),
      body: t(
        "१,२५,००० बगलामुखी मूल मन्त्र जप — स्तम्भन शक्ति का जागरण, शत्रु-दोष का स्तम्भन।",
        "1,25,000 chants of the Bagalamukhi Mool Mantra — awakening her power of stambhan (stilling) and bringing to a halt the doshas caused by enemies.",
      ),
    },
    {
      n: t("४", "4"),
      title: t(
        "लक्ष्मी सूक्त एवं श्री सूक्त पाठ",
        "Lakshmi Sukta & Shri Sukta Path",
      ),
      body: t(
        "अष्टलक्ष्मी आह्वान — धन, सौभाग्य, स्थिरता एवं समृद्धि की कृपा का संचार।",
        "Invocation of the Ashta Lakshmi — calling down the grace of wealth, good fortune, stability and abundance.",
      ),
    },
    {
      n: t("५", "5"),
      title: t(
        "विषकन्या दोष निवारण विशेष होम",
        "Special Homa for Vishkanya Dosh Nivaran",
      ),
      body: t(
        "हल्दी, पीली सरसों, गुग्गुल एवं औषधि-समिधा से विशेष आहुतियाँ — दोष का दहन।",
        "Special offerings into the sacred fire of turmeric, yellow mustard, guggul and herbal samidha — burning away the dosh.",
      ),
    },
    {
      n: t("६", "6"),
      title: t(
        "सहस्रधारा अभिषेक एवं पूर्णाहुति",
        "Sahasradhara Abhishek & Purnahuti",
      ),
      body: t(
        "माँ का दुग्ध-घृत-मधु से अभिषेक, पूर्णाहुति, आरती एवं प्रसाद वितरण।",
        "Abhishek of Maa with milk, ghee and honey, followed by the purnahuti (final offering), aarti and the distribution of prasad.",
      ),
    },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden border-t border-gold/10 px-6 py-32 md:px-16"
    >
      <motion.div
        style={{ scale: imgScale }}
        className="pointer-events-none absolute inset-0 opacity-25"
      >
        <img
          src={sanctum}
          alt=""
          className="h-full w-full object-cover blur-[2px] scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night-deep via-night-deep/70 to-night-deep" />
      </motion.div>

      <div className="relative mx-auto max-w-5xl">
        <div className="text-center">
          <ChapterLabel n={t("अध्याय तीन", "Chapter Three")} label="The Ritual unfolds" />
          <h2 className="mt-5 font-deva text-4xl leading-[1.6] text-gradient-gold sm:text-5xl">
            {t("यह महापूजा कैसे की जाती है?", "How Is This Mahapuja Performed?")}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl font-display text-lg italic text-foreground/70">
            {t(
              "शास्त्रों के अनुसार, चरण-दर-चरण — एक पवित्र यात्रा।",
              "Step by step, as the shastras prescribe — a sacred journey.",
            )}
          </p>
        </div>

        <ol className="relative mt-20 space-y-10 pl-14 md:pl-16">      {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }}
              className="relative min-h-[70px]"
            >
            <span className="absolute left-[-3.2rem] top-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-night-deep text-gold shadow-glow md:left-[-3.55rem]">
                <span className="font-deva text-lg">{s.n}</span>
              </span>
              <h3 className="pr-2 font-deva text-xl leading-relaxed text-gold sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/75 sm:text-base">
                {s.body}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------- SWAMI JI --------------------------- */
function ChapterSwami() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { damping: 30, stiffness: 90 });
  const imgY = useTransform(smooth, [0, 1], ["10%", "-10%"]);
  const textY = useTransform(smooth, [0, 1], ["25%", "-15%"]);
  const { t } = useLang();

  return (
    <section
      ref={ref}
      className="relative grid min-h-screen grid-cols-1 items-center gap-14 overflow-hidden border-t border-gold/10 px-6 py-32 md:grid-cols-2 md:px-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,oklch(0.32_0.12_25/0.45),transparent_60%)]" />

      <motion.div style={{ y: imgY }} className="relative">
        <div className="ring-gold relative aspect-[4/5] overflow-hidden rounded-2xl glow-gold">
          <img
            src={swamiPuja}
            alt={t(
              "परम पूज्य संत स्वामी श्री विजयानंद पुरी जी महाराज द्वारा महापूजा",
              "The Mahapuja being performed by Param Pujya Sant Swami Shri Vijayanand Puri Ji Maharaj",
            )}
            className="h-full w-full object-cover"
            loading="lazy"
            width={1536}
            height={1024}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-deep via-night-deep/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs uppercase tracking-[0.3em] text-gold/80">
              {t("आचार्य एवं अनुष्ठान-कर्ता", "Acharya & Performer of the Anushthan")}
            </p>
            <p className="mt-2 font-deva text-xl text-gold-glow text-glow">
              {t(
                <>
              परम पूज्य संत स्वामी
              <br />
              श्री विजयानंद पुरी जी महाराज
                </>,
                <>
                  Param Pujya Sant Swami
                  <br />
                  Shri Vijayanand Puri Ji Maharaj
                </>,
              )}
            </p>
            <p>{t("श्री पंचायती महानिर्वाणीअखाड़ा", "Shri Panchayati Mahanirvani Akhada")}</p>
          </div>
        </div>
      </motion.div>

      <motion.div style={{ y: textY }} className="relative max-w-xl">
        <ChapterLabel n={t("अध्याय चार", "Chapter Four")} label="Performed only by" />
        <h2 className="mt-5 font-deva text-4xl leading-[1.5] text-gradient-gold sm:text-5xl">
          {t(
            <>
          केवल पूज्य स्वामी जी के
          <br />
          कर-कमलों से
            </>,
            <>
              Only by the Sacred Hands
              <br />
              of Pujya Swami Ji
            </>,
          )}
        </h2>
        <p className="mt-6 font-display text-lg leading-relaxed text-foreground/85">
          {t(
            <>
          यह दिव्य महापूजा माँ बगलामुखी मंदिर, उज्जैन में{" "}
          <span className="text-gold">
            परम पूज्य संत स्वामी श्री विजयानंद पुरी जी महाराज
          </span>{" "}
          के मार्गदर्शन एवं प्रत्यक्ष सान्निध्य में ही सम्पन्न की जाती है।
            </>,
            <>
              At Maa Bagalamukhi Mandir, Ujjain, this divine Mahapuja is performed only under
              the guidance and in the direct presence of{" "}
              <span className="text-gold">
                Param Pujya Sant Swami Shri Vijayanand Puri Ji Maharaj
              </span>
              .
            </>,
          )}
        </p>
        <p className="mt-4 leading-relaxed text-foreground/70">
          {t(
            <>
          वर्षों की कठोर साधना, गुरु परम्परा एवं सिद्धि के बल पर पूज्य स्वामी जी
          इस गुप्त अनुष्ठान को शास्त्र-सम्मत विधि से सम्पन्न कराते हैं — जिससे
          साधक को पूर्ण फल की प्राप्ति होती है।
            </>,
            <>
              Through years of rigorous sadhana, the strength of the guru tradition and his
              spiritual attainment (siddhi), Pujya Swami Ji performs this closely guarded
              anushthan exactly as the shastras prescribe — so that the seeker receives its
              complete fruit.
            </>,
          )}
        </p>

        <div className="mt-8 space-y-3">
          <Bullet>{t("शास्त्रोक्त वैदिक विधि से अनुष्ठान", "Performed by the Vedic rites laid down in the shastras")}</Bullet>
          <Bullet>{t("सिद्ध मंत्र-शक्ति का प्रत्यक्ष संचार", "Direct transmission of siddha mantra-shakti")}</Bullet>
          <Bullet>{t("साधक के नाम-गोत्र से व्यक्तिगत संकल्प", "A personal sankalp in the seeker's own name and gotra")}</Bullet>
          <Bullet>{t("केवल माँ बगलामुखी मंदिर, उज्जैन में", "Only at Maa Bagalamukhi Mandir, Ujjain")}</Bullet>
        </div>
      </motion.div>
    </section>
  );
}

/* --------------------------- CLOSING --------------------------- */
function Closing() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden border-t border-gold/10 px-6 py-32 text-center">
      <Embers count={18} />
      <div className="relative mx-auto max-w-3xl">
        <Leaf className="mx-auto h-8 w-8 text-gold/70" />
        <h2 className="mt-6 font-deva text-4xl leading-[1.5] text-gradient-gold sm:text-5xl">
          {t("माँ की कृपा एक बार पुकारिए", "Call Upon the Mother's Grace")}
        </h2>
        <p className="mt-6 font-display text-lg italic text-foreground/75">
          {t(
            "\"जो माँ के द्वार आया, वो खाली नहीं लौटा।\"",
            "\"No one who came to the Mother's door has ever left empty-handed.\"",
          )}
        </p>
        <p className="mt-4 text-foreground/70">
          {t(
            <>
          अनुष्ठान, मुहूर्त एवं संकल्प की जानकारी हेतु मंदिर परिसर में पधारें
          अथवा संपर्क करें।
            </>,
            <>
              For details of the anushthan, the muhurat and the sankalp, please visit the
              temple or get in touch with us.
            </>,
          )}
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-4">

  

  {/* CONTACT */}

  <a
  href="tel:09669401930"
    className="
      rounded-full

      border
      border-gold/40

      bg-gold/10

      px-7
      py-3

      text-sm

      text-gold

      backdrop-blur-md

      transition-all
      duration-300

      hover:bg-gold/20
      hover:scale-[1.04]
    "
  >
    {t("संपर्क करें", "Contact Us")}
  </a>

  {/* DONATION */}

  <a
    href="/donate"
    className="
      rounded-full

      bg-[#7a1f10]

      px-7
      py-3

      text-sm

      text-[#ffe7b0]

      shadow-[0_0_25px_rgba(180,70,20,0.25)]

      transition-all
      duration-300

      hover:scale-[1.04]
      hover:bg-[#942b15]
    "
  >
    {t("दान करें", "Donate")}
  </a>

  {/* OTHER PUJAS */}

  <a
    href="/puja"
    className="
      rounded-full

      border
      border-gold/30

      px-7
      py-3

      text-sm

      text-gold-soft

      transition-all
      duration-300

      hover:bg-gold/10
      hover:scale-[1.04]
    "
  >
    {t("अन्य पूजाएँ", "Other Pujas")}
  </a>

  
</div>
      </div>
    </section>
  );
}

/* --------------------------- helpers --------------------------- */
function Pill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-night/60 px-3 py-1 text-xs text-gold-soft">
      {icon}
      {label}
    </span>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-1.5 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold shadow-[0_0_8px_oklch(0.82_0.14_80/0.9)]" />
      <span className="text-foreground/80">{children}</span>
    </div>
  );
}
