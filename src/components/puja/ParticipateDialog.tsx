import * as Dialog from "@radix-ui/react-dialog";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";

import { formatPrice, type Puja } from "@/data/pujas";
import { useLang } from "@/lib/i18n";

// The booking goes to the temple's WhatsApp (the same number as the floating
// WhatsApp button): the form only prepares the message, the visitor sends it.
const TEMPLE_WHATSAPP = "917770068415";

type Mode = "temple" | "afar";

const field =
  "mt-1.5 block w-full rounded-lg border border-[#D9B25A]/70 bg-white px-3.5 py-2.5 text-[17px] text-[#3B2418] shadow-[inset_0_1px_2px_rgba(90,26,20,0.06)] outline-none transition placeholder:text-[#9A8068]/80 focus:border-[#A3231B] focus:ring-2 focus:ring-[#A3231B]/20";
const labelText = "block text-[15px] font-semibold text-[#5A1A14]";

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;
  return (
    <div>
      <label htmlFor={id} className={labelText}>
        {label}
      </label>
      {children({ id, describedBy: note ? noteId : undefined })}
      {note && (
        <p
          id={noteId}
          className={`mt-1 text-sm ${error ? "font-semibold text-[#A3231B]" : "text-[#7A6150]"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}

export function ParticipateDialog({
  puja,
  trigger,
}: {
  puja: Puja;
  /** The button that opens the form. */
  trigger: ReactNode;
}) {
  const { lang, t, pick } = useLang();
  const [open, setOpen] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [mode, setMode] = useState<Mode>("temple");

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setSentUrl(null);
      setErrors({});
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const name = value("name");
    const phone = value("phone").replace(/[\s-]/g, "");
    const digits = phone.replace(/^\+?91/, "");

    const next: typeof errors = {};
    if (!name) next.name = t("कृपया अपना नाम लिखें।", "Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(digits))
      next.phone = t(
        "कृपया 10 अंकों का सही मोबाइल नंबर लिखें।",
        "Please enter a valid 10-digit mobile number.",
      );
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(
        next.name ? "[name=name]" : "[name=phone]",
      );
      first?.focus();
      return;
    }

    const date = value("date");
    const details = [
      `${t("पूजा", "Pooja")}: ${puja.title.hi} (${puja.title.en})`,
      `${t("दक्षिणा", "Dakshina")}: ${formatPrice(puja.price)}`,
      `${t("नाम", "Name")}: ${name}`,
      `${t("मोबाइल", "Mobile")}: ${phone}`,
      value("gotra") && `${t("गोत्र", "Gotra")}: ${value("gotra")}`,
      value("city") && `${t("शहर", "City")}: ${value("city")}`,
      date &&
        `${t("इच्छित तिथि", "Preferred date")}: ${new Date(`${date}T00:00`).toLocaleDateString(
          lang === "en" ? "en-IN" : "hi-IN",
          { day: "numeric", month: "long", year: "numeric" },
        )}`,
      `${t("सहभागिता", "Joining")}: ${
        mode === "temple"
          ? t("मंदिर में उपस्थित होकर", "In person at the temple")
          : t("दूर से (ऑनलाइन)", "From afar (online)")
      }`,
      value("sankalp") && `${t("संकल्प / मनोकामना", "Sankalp / wish")}: ${value("sankalp")}`,
    ].filter(Boolean);

    const text = [
      t("🙏 पूजा में सहभागिता हेतु निवेदन", "🙏 Request to participate in a pooja"),
      "",
      ...details,
    ].join("\n");
    const url = `https://wa.me/${TEMPLE_WHATSAPP}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-[#2A0D08]/60 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed inset-x-0 bottom-0 z-[100] max-h-[92svh] overflow-y-auto rounded-t-[1.75rem] bg-[#FFF9EC] text-[#3B2418] shadow-[0_-20px_60px_-20px_rgba(60,15,10,0.6)] outline-none sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:w-[min(560px,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[1.75rem]"
          aria-describedby={undefined}
          data-lenis-prevent
        >
          {/* header */}
          <div className="sticky top-0 z-10 border-b border-[#E7CF9C] bg-[linear-gradient(180deg,#FFF4D9,#FFF9EC)] px-6 pb-4 pt-5 sm:px-8">
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-[#D9B25A]/60 sm:hidden" />
            <Dialog.Title
              className={`pr-10 text-[#5A1A14] ${lang === "en" ? "font-display text-[1.7rem] font-semibold leading-tight" : "font-hindi text-[1.75rem] leading-snug"}`}
            >
              {t("पूजा में सहभागिता", "Participate in the Pooja")}
            </Dialog.Title>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 text-[17px] text-[#6B4A36]">
              <span className={lang === "en" ? "font-display font-semibold" : "font-hindi"}>
                {pick(puja.title)}
              </span>
              <span className="font-semibold text-[#A3231B]">{formatPrice(puja.price)}</span>
            </p>
            <Dialog.Close
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-[#5A1A14] transition hover:bg-[#F3E3C3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3231B]"
              aria-label={t("बंद करें", "Close")}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>

          {sentUrl ? (
            <div className="px-6 pb-8 pt-8 text-center sm:px-8" role="status">
              <CheckCircle2 className="mx-auto h-14 w-14 text-[#2E7D32]" aria-hidden="true" />
              <p
                className={`mt-4 text-[#5A1A14] ${lang === "en" ? "font-display text-2xl font-semibold" : "font-hindi text-2xl"}`}
              >
                {t("आपका विवरण तैयार है", "Your details are ready")}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-[17px] leading-relaxed text-[#5C4333]">
                {t(
                  "WhatsApp में संदेश भेज दें। पूजा की तिथि एवं दक्षिणा की पुष्टि मंदिर कार्यालय से होगी।",
                  "Send the message in WhatsApp. The temple office will confirm the date and dakshina.",
                )}
              </p>
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F9D55] px-6 py-3 text-[17px] font-semibold text-white shadow-[0_12px_26px_-14px_rgba(20,90,50,0.9)] transition hover:bg-[#188247]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t("WhatsApp फिर से खोलें", "Open WhatsApp again")}
              </a>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="space-y-5 px-6 pb-7 pt-6 sm:px-8">
              <Field label={t("पूरा नाम *", "Full name *")} error={errors.name}>
                {({ id, describedBy }) => (
                  <input
                    id={id}
                    name="name"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={describedBy}
                    className={field}
                  />
                )}
              </Field>

              <Field
                label={t("मोबाइल / WhatsApp नंबर *", "Mobile / WhatsApp number *")}
                error={errors.phone}
              >
                {({ id, describedBy }) => (
                  <input
                    id={id}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="98XXXXXXXX"
                    aria-invalid={!!errors.phone}
                    aria-describedby={describedBy}
                    className={field}
                  />
                )}
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label={t("गोत्र", "Gotra")}
                  hint={t("ज्ञात न हो तो खाली छोड़ दें", "Leave blank if not known")}
                >
                  {({ id, describedBy }) => (
                    <input id={id} name="gotra" aria-describedby={describedBy} className={field} />
                  )}
                </Field>
                <Field label={t("शहर", "City")}>
                  {({ id }) => (
                    <input id={id} name="city" autoComplete="address-level2" className={field} />
                  )}
                </Field>
              </div>

              <Field label={t("इच्छित तिथि", "Preferred date")}>
                {({ id }) => (
                  <input id={id} name="date" type="date" min={today()} className={field} />
                )}
              </Field>

              <fieldset>
                <legend className={labelText}>
                  {t("आप कैसे जुड़ेंगे?", "How will you join?")}
                </legend>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {(
                    [
                      ["temple", t("मंदिर में उपस्थित होकर", "In person at the temple")],
                      ["afar", t("दूर से (ऑनलाइन)", "From afar (online)")],
                    ] as const
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 text-[16px] transition ${
                        mode === value
                          ? "border-[#A3231B] bg-[#FDEBD3] text-[#5A1A14]"
                          : "border-[#D9B25A]/70 bg-white text-[#4A3426] hover:border-[#B8892E]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="mode"
                        value={value}
                        checked={mode === value}
                        onChange={() => setMode(value)}
                        className="h-4 w-4 accent-[#A3231B]"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field label={t("संकल्प / मनोकामना", "Your sankalp or wish")}>
                {({ id }) => (
                  <textarea
                    id={id}
                    name="sankalp"
                    rows={3}
                    placeholder={t(
                      "जिस उद्देश्य से पूजा करवाना चाहते हैं",
                      "The purpose for which you wish to offer this pooja",
                    )}
                    className={`${field} resize-y`}
                  />
                )}
              </Field>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#B72A20,#951C15)] px-6 py-4 text-[18px] font-semibold text-[#FFF6E3] shadow-[0_16px_30px_-16px_rgba(120,25,15,0.9)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3231B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9EC]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t("WhatsApp पर निवेदन भेजें", "Send request on WhatsApp")}
              </button>
              <p className="text-center text-sm text-[#7A6150]">
                {t(
                  "आपका विवरण मंदिर के WhatsApp नंबर पर भेजा जाएगा।",
                  "Your details will be sent to the temple's WhatsApp number.",
                )}
              </p>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
