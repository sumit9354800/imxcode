import { PageBanner, SplitEditorial } from "@/components/images/ImageSections";
import { faqItems } from "@/data/faq";
import { getPricing } from "@/lib/db/queries";
import PricingHero from "@/components/pricing/PricingHero";
import PricingProcess from "@/components/pricing/PricingProcess";
import PricingCategoryTabs from "@/components/pricing/PricingCategoryTabs";

const startQuestion = faqItems[faqItems.length - 1];

export default async function PricingPage() {
  const pricing = await getPricing();

  return (
    <main>
      <PageBanner slot="bannerPricing" title="Pricing" />
      <PricingHero />
      <PricingProcess />
      <SplitEditorial slot="pricingEditorial" title={startQuestion.question} text={startQuestion.answer} href="/contact" linkLabel="Start a conversation" />
      <PricingCategoryTabs pricing={pricing} />
    </main>
  );
}
