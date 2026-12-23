import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import maaTrishulLogo from "@/assets/maa_trishul_logo.webp";
import { useLang } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";

// In page order, so the menu reads like the homepage.
// label: English. hi: the full Hindi name, for the mobile menu. hiShort: a
// short Hindi name that fits the desktop bar.
const links: {
  href: string;
  section: string;
  label: string;
  hi: string;
  hiShort: string;
  mobileOnly?: boolean;
}[] = [
  { href: "/#home", section: "#home", label: "Home", hi: "मुख्य", hiShort: "मुख्य" },
  { href: "/#events", section: "#events", label: "Pooja", hi: "पूजा", hiShort: "पूजा" },
  { href: "/#about", section: "#about", label: "Devi", hi: "देवी", hiShort: "देवी" },
  { href: "/#vishkanya", section: "#vishkanya", label: "Vishkanya", hi: "विषकन्या दोष निवारण", hiShort: "विषकन्या" },
  { href: "/#guruji", section: "#guruji", label: "Guruji", hi: "संत परिचय", hiShort: "गुरुजी" },
  { href: "/#mandir", section: "#mandir", label: "Mandir", hi: "मंदिर", hiShort: "मंदिर" },
  { href: "/#vyavastha", section: "#vyavastha", label: "Facilities", hi: "श्रद्धालुओं के लिए व्यवस्था", hiShort: "व्यवस्था" },
  // Its own page, not a homepage section; "#gallery" marks it active there.
  { href: "/chitra-sangrah", section: "#gallery", label: "Gallery", hi: "चित्र संग्रह", hiShort: "चित्र संग्रह" },
  // On desktop the "दान करें" button already leads here, so this link is
  // shown only in the mobile menu.
  { href: "/#donation", section: "#donation", label: "Donation", hi: "दान", hiShort: "दान", mobileOnly: true },
];


export function Navbar() {
  const { lang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  const [open, setOpen] = useState(false);

  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = links.map((l) =>
        document.querySelector(l.section)
      );

      sections.forEach((s, i) => {
        if (!s) return;

        const r = (
          s as HTMLElement
        ).getBoundingClientRect();

        if (r.top <= 120 && r.bottom >= 120) {
          setActive(links[i].section);
        }
      });
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    onScroll();

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        fixed
        top-0
        inset-x-0
        z-50

        transition-all
        duration-500

        ${
          scrolled
            ? "backdrop-blur-xl bg-[#7a090d]/90 border-b border-gold/25 shadow-[0_10px_30px_-18px_rgba(40,2,4,0.9)]"
            : "bg-transparent"
        }
      `}
    >
      {/* -------------------------------------------------------------------------- */}
      {/*                               NAV CONTAINER                                */}
      {/* -------------------------------------------------------------------------- */}

      <div
        className="
          mx-auto

          max-w-7xl

          h-20

          px-4
          sm:px-6
          lg:px-10

          flex
          items-center
          justify-between
        "
      >

        {/* -------------------------------------------------------------------------- */}
        {/*                                  BRANDING                                  */}
        {/* -------------------------------------------------------------------------- */}

        <a
          href="/"
          className="
            flex
            items-center

            gap-2
            sm:gap-3

            group

            min-w-0
          "
        >

          {/* -------------------------------------------------------------------------- */}
          {/*                                   LOGO                                     */}
          {/* -------------------------------------------------------------------------- */}

          <span
                className="
                  relative

                  flex
                  items-center
                  justify-center

                  w-10
                  h-10

                  sm:w-12
                  sm:h-12

                  md:w-14
                  md:h-14

                  rounded-full

                  overflow-hidden

                  shadow-gold

                  shrink-0

                  transition-transform
                  duration-300

                  hover:scale-105
                "
              >
                <img
                  src={maaTrishulLogo}
                  alt={t("माँ बगलामुखी लोगो", "Maa Bagalamukhi logo")}
                  className={`
                    h-full
                    w-full

                    object-contain

                    scale-[1.02]

                    sm:scale-[1.08]

                    transition-[filter]
                    duration-500

                    ${
                      scrolled
                        ? "[filter:drop-shadow(0_0_1.5px_rgba(255,240,205,0.95))_drop-shadow(0_0_10px_rgba(255,210,120,0.65))]"
                        : "drop-shadow-[0_0_10px_rgba(255,210,120,0.35)]"
                    }
                  `}
                />

  {/* GLOW RING */}

  <span
    className="
      absolute
      inset-0

      rounded-full

      animate-glow-pulse

      pointer-events-none
    "
  />
</span>
          {/* -------------------------------------------------------------------------- */}
          {/*                                   TEXT                                     */}
          {/* -------------------------------------------------------------------------- */}

          <div
            className="
              leading-tight

              min-w-0
            "
          >
            <div
              className="
                font-display

                text-[13px]
                sm:text-base

                tracking-[0.18em]
                sm:tracking-[0.25em]

                text-ivory

                uppercase

                whitespace-nowrap
              "
            >
              Bagalamukhi
            </div>

            <div
              className="
                font-hindi

                text-[9px]
                sm:text-[11px]

                text-gold/80

                leading-[1.4]

                overflow-visible
              "
            >
            ॐ ह्रीं बगलामुखी देव्यै नमः
            </div>
          </div>
        </a>

        {/* -------------------------------------------------------------------------- */}
        {/*                              DESKTOP NAV                                    */}
        {/* -------------------------------------------------------------------------- */}

        <nav
          className="
            hidden
            xl:flex

            items-center
            gap-0.5
          "
        >
          {links.filter((l) => !l.mobileOnly).map((l) => {
            const isActive = active === l.section;

            return (
              <a
                key={l.href}
                href={l.href}
                className={`
                  relative

                  px-3
                  py-2

                  whitespace-nowrap

                  ${
                    lang === "en"
                      ? "font-display text-[13px] uppercase tracking-[0.12em]"
                      : "font-hindi text-[15px]"
                  }

                  transition-colors

                  ${
                    isActive
                      ? "text-gold"
                      : "text-ivory/70 hover:text-ivory"
                  }
                `}
              >
                <span>{lang === "en" ? l.label : l.hiShort}</span>

                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="
                      absolute

                      left-1/2
                      bottom-1

                      h-px
                      w-6

                      -translate-x-1/2

                      bg-gold
                    "
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </a>
            );
          })}

          {/* DONATION BUTTON */}

          <a
            href="/#donation"
            className="
              ml-3

              rounded-full

              bg-vermillion

              border
              border-gold/70

              px-6
              py-2.5

              text-sm

              font-hindi

              tracking-wide

              text-ivory

              shadow-deep

              transition-transform

              hover:scale-[1.04]
            "
          >
            {t("दान करें", "Donate")}
          </a>

          <LanguageToggle className="ml-3" />
        </nav>

        {/* -------------------------------------------------------------------------- */}
        {/*                              MOBILE BUTTON                                  */}
        {/* -------------------------------------------------------------------------- */}

        {/* language switch, always visible on small screens */}
        <div className="flex items-center gap-2 xl:hidden">
        <LanguageToggle />

        <button
          className="
            grid
            place-items-center

            w-10
            h-10

            rounded-full

            border
            border-gold/30

            bg-gold/15

            text-ivory
          "
          onClick={() => setOpen(!open)}
          aria-label={t("मेनू", "Menu")}
          aria-expanded={open}
        >
          {open ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>
        </div>
      </div>

      {/* -------------------------------------------------------------------------- */}
      {/*                               MOBILE MENU                                   */}
      {/* -------------------------------------------------------------------------- */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            className="
              xl:hidden

              overflow-hidden

              border-t
              border-gold/20

              bg-[#6a070b]/[0.97]

              backdrop-blur-xl
            "
          >
            <div
              className="
                flex
                flex-col
                gap-1

                px-6
                py-6
              "
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="
                    flex
                    items-center
                    justify-between

                    rounded-xl

                    px-4
                    py-3

                    hover:bg-gold/10
                  "
                >
                  <span
                    className={
                      lang === "en"
                        ? "font-display text-sm uppercase tracking-[0.2em] text-ivory"
                        : "font-hindi text-base text-ivory"
                    }
                  >
                    {lang === "en" ? l.label : l.hi}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
