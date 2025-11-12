import BannersSection from '@/components/BannersSection';
import CardsSection from '@/components/CardsSection';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import GraphicSection from '@/components/GraphicSection';
import Hero from '@/components/Hero';
import StepsSection from '@/components/StepsSection';
import VideoSection from '@/components/VideoSection';

export default function Home() {
  return (
    <>
      <Hero />
      <VideoSection />
      <GraphicSection />
      <StepsSection />
      <CardsSection />
      <BannersSection />
      <Faq />
      <Footer />
    </>
  );
}
