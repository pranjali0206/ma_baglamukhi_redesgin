import type { Bi } from "@/lib/lang";

/** The written description of one pooja, shown on its own page. */
export type PujaContent = {
  /** The pooja's name. */
  title: Bi;
  /** One short line under the name, on cards and the page hero. */
  tagline: Bi;
  /** Two or three sentences: what the pooja is. */
  about: Bi;
  /** The troubles it is performed for. */
  problem: Bi;
  /** How it is performed, in one line. */
  how: Bi;
  /** What it helps with: four or five short points. */
  benefits: Bi[];
  /** Who should take part: three or four short points. */
  forWhom: Bi[];
  /** The order of the ritual: four or five short steps. */
  process: Bi[];
  /** How long it takes, e.g. "लगभग 2 घंटे" / "About 2 hours". */
  duration: Bi;
};
