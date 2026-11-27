import Hero from "@/components/hero/Hero";
import { BrandExperience, Categories, FeaturedBikes, FeaturedGear, JournalPreview, Newsletter, Performance, Promo } from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero /><FeaturedBikes /><Categories /><BrandExperience /><Performance /><FeaturedGear /><Promo /><JournalPreview /><Newsletter />
    </>
  );
}
