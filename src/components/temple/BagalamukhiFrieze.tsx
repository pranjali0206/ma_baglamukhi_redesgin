import katha from "@/assets/bagalamukhi-katha.webp";
import { useLang } from "@/lib/i18n";

// --------------------------------------------------------------------------
// कथा पट्टिका — one line-art strip telling Maa Bagalamukhi's story, read left
// to right: conch and praying devas · the cosmic storm · Vishnu's tapas at
// Haridra Sarovar → Maa on her lion-throne, mace raised, holding
// Madanasura's tongue → worship today: havan, aarti, sadhana, prayer, conch.
// The page colour matches the artwork's paper so the edges disappear. On
// narrow screens the strip keeps a readable height and crops at the sides,
// keeping Maa in the centre.
// --------------------------------------------------------------------------
export function BagalamukhiFrieze() {
  const { t } = useLang();

  return (
    <div className="bg-[#FEEED3]">
      <img
        src={katha}
        alt={t(
          "माँ बगलामुखी की कथा का चित्रण: तूफ़ान, हरिद्रा सरोवर में विष्णु जी का तप, सिंहासन पर माँ बगलामुखी द्वारा मदनासुर का स्तम्भन, और हवन, आरती व साधना करते भक्त",
          "The story of Maa Bagalamukhi: the cosmic storm, Vishnu's tapas at Haridra Sarovar, Maa Bagalamukhi on her throne holding the demon Madanasura still, and devotees performing havan, aarti and sadhana",
        )}
        width={2172}
        height={645}
        loading="lazy"
        decoding="async"
        className="mx-auto block h-[max(170px,29.7vw)] max-h-[560px] w-full max-w-[1886px] object-cover object-bottom"
      />
    </div>
  );
}
