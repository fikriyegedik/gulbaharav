import Hero from '@/components/Hero';
import AttorneyIntro from '@/components/AttorneyIntro';
import ServiceCard from '@/components/ServiceCard';
import FeaturedArticles from '@/components/FeaturedArticles';
import WhyChooseUs from '@/components/WhyChooseUs';
import CTASection from '@/components/CTASection';
import { getArticles } from '@/lib/wordpress';

export default async function HomePage() {
  const { articles } = await getArticles(1, 4);

  return (
    <>
      <Hero />
      <AttorneyIntro />
      <ServiceCard />
      <FeaturedArticles articles={articles} />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
