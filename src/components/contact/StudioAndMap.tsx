import SmartImage from "@/components/images/SmartImage";
import { getSettings } from "@/lib/db/queries";
import { cn } from "@/lib/utils";

/** Studio picture, with a map beside it once an address is saved in the admin */
export default async function StudioAndMap() {
  const { address, businessName } = await getSettings();

  return (
    <section aria-label="Our studio" className="bg-bg">
      <div className={cn("mx-auto grid max-w-[1600px] gap-3 px-5 py-10 sm:px-8 lg:gap-5 lg:px-12 lg:py-16 xl:px-16", address && "lg:grid-cols-2")}>
        <SmartImage slot="contactStudio" ratio={address ? undefined : "21/9"} sizes={address ? "(max-width: 1023px) 100vw, 50vw" : "100vw"} className="rounded-card" />
        {address && (
          <div className="relative min-h-[300px] overflow-hidden rounded-card border border-line bg-surface">
            <iframe
              title={`Map showing ${businessName}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        )}
      </div>
    </section>
  );
}
