import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import WhyWeBuiltThis from '@/components/WhyWeBuiltThis';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Download from '@/components/Download';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyWeBuiltThis />
        <Features />
        <HowItWorks />
        <Download />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
