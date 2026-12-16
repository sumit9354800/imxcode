import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import type { SiteSettings } from "@/data/settings";
import { whatsappLink } from "@/lib/utils";

/** Desktop only. On phones the same two actions sit in the top bar. */
export default function FloatingContactButtons({ settings }: { settings: SiteSettings }) {
  const button =
    "flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg text-ink shadow-soft transition hover:border-muted active:scale-95";

  return (
    <div className="chrome fixed bottom-5 right-5 z-[60] hidden flex-col gap-3 lg:flex">
      <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={button}>
        <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
      </a>
      <a href={`tel:${settings.phone.replace(/\s/g, "")}`} aria-label={`Call us at ${settings.phone}`} className={button}>
        <FiPhone className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </a>
    </div>
  );
}
