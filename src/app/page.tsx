import Hero from '@/components/Hero';
import AttorneyIntro from '@/components/AttorneyIntro';
import ServiceCard from '@/components/ServiceCard';
import WhyChooseUs from '@/components/WhyChooseUs';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AttorneyIntro />
      <ServiceCard />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
