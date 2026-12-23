import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock } from "lucide-react";

import { formatPrice, type Puja } from "@/data/pujas";
import { useLang } from "@/lib/i18n";
import { PoojaIcon } from "@/components/temple/ornaments";

/** A pooja card: photo, name, rate. Opens the pooja's own page. */
export function PujaTile({ puja, headingLevel = 3 }: { puja: Puja; headingLevel?: 2 | 3 }) {
  const { lang, t, pick } = useLang();
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <Link
      to="/puja/$slug"
      params={{ slug: puja.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-[#E4C98F] bg-[#FFFBF2] shadow-[0_18px_40px_-28px_rgba(110,60,20,0.55)] transition duration-500 ease-out hover:-translate-y-1 hover:border-[#C99A45] hover:shadow-[0_26px_50px_-26px_rgba(110,60,20,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3231B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF3E2] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#F2D08A,#D9A752_60%,#B9853A)]">
        {puja.photo ? (
          <img
            src={puja.photo}
            alt=""
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <PoojaIcon name="diya" className="w-[34%] text-[#FFF3D6]/90" />
          </div>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-[#FFF8E8]/95 px-3.5 py-1.5 text-[17px] font-semibold text-[#8E1D16] shadow-[0_6px_16px_-8px_rgba(60,20,10,0.6)]">
          {formatPrice(puja.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <Heading
          className={`text-[#5A1A14] ${
            lang === "en"
              ? "font-display text-[1.55rem] font-semibold leading-[1.15]"
              : "font-hindi text-[1.55rem] leading-[1.35]"
          }`}
        >
          {pick(puja.title)}
        </Heading>
        <p className="mt-1.5 text-[16px] leading-relaxed text-[#6B4A36]">{pick(puja.tagline)}</p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-[15px]">
          <span className="flex items-center gap-1.5 text-[#7A6150]">
            <Clock className="h-4 w-4 shrink-0 text-[#B8892E]" aria-hidden="true" />
            {pick(puja.duration)}
          </span>
          <span className="flex shrink-0 items-center gap-1 font-semibold text-[#A3231B]">
            {t("विवरण", "Details")}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
