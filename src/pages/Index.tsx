import GovHeader from '@/components/layout/GovHeader';
import GovFooter from '@/components/layout/GovFooter';
import HeroSection from '@/components/home/HeroSection';
import { MapSection } from '@/components/dashboard/MapSection';
import FeaturesSection from '@/components/home/FeaturesSection';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <GovHeader />
      <main className="flex-1">
        <HeroSection />
        <div className="container-gov px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-10 relative z-20 mb-20">
          <MapSection />
        </div>
        <FeaturesSection />
      </main>
    </div>
  );
};

export default Index;
