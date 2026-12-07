import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Apple, Smartphone, CheckCircle } from 'lucide-react';
import appScreen1 from '@/assets/app-screen-1.png';
import appScreen2 from '@/assets/app-screen-2.png';
import appScreen3 from '@/assets/app-screen-3.png';
import heroBackground from '@/assets/hero-background.png';
import iosQRCode from '@/assets/ios-qrcode.png';
import androidQRCode from '@/assets/android-qrcode.png';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const screenshots = [appScreen1, appScreen2, appScreen3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % screenshots.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [screenshots.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground}
          alt="Hiking trail background"
          className="w-full h-full object-cover opacity-95"
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="animate-fade-in-up bg-background/80 backdrop-blur-sm rounded-2xl p-6 shadow-custom-md border border-border">
            <div className="flex items-center gap-5 mb-6">
              <img
                src={import.meta.env.BASE_URL + 'logo.png'}
                alt="No Poo Left Behind Logo"
                className="w-20 h-24 md:w-28 md:h-32 object-contain"
              />
              <h1 className="mb-0 text-4xl md:text-5xl font-bold text-foreground drop-shadow-md">
                Never Forget a Poo Pick Up Again
              </h1>
            </div>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Drop a poo pin when your dog goes—whether you left a waste bag or ran out. Get reminders to return and clean up every time.
            </p>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center rounded-full bg-foreground/20 p-1">
                  <CheckCircle className="w-6 h-6 text-foreground drop-shadow-md" />
                </span>
                <span className="text-foreground">Offline-first</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center rounded-full bg-foreground/20 p-1">
                  <CheckCircle className="w-6 h-6 text-foreground drop-shadow-md" />
                </span>
                <span className="text-foreground">Privacy-focused</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center rounded-full bg-foreground/20 p-1">
                  <CheckCircle className="w-6 h-6 text-foreground drop-shadow-md" />
                </span>
                <span className="text-foreground">Smart reminders</span>
              </div>
            </div>

            {/* QR Codes and App Store Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
              {/* iOS */}
              <div className="bg-card rounded-2xl p-6 shadow-custom-md border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Apple className="w-6 h-6 text-foreground" />
                  <span className="font-semibold">iOS App</span>
                </div>

                <a
                  href="https://apps.apple.com/us/app/no-poo-left-behind/id6756034871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-muted rounded-xl p-4 mb-4"
                >
                  <img
                    src={iosQRCode}
                    alt="iOS App QR Code"
                    className="w-[150px] h-[150px] bg-background border-2 border-border rounded-lg object-contain mx-auto"
                  />
                </a>

                <a
                  href="https://apps.apple.com/us/app/no-poo-left-behind/id6756034871"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-foreground text-background rounded-lg py-3 px-4 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Apple size={24} />
                  <div className="text-left text-xs">
                    <div className="text-[10px] opacity-80">Download on the</div>
                    <div className="font-semibold text-sm">App Store</div>
                  </div>
                </a>
              </div>

              {/* Android */}
              <div className="bg-card rounded-2xl p-6 shadow-custom-md border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <Smartphone className="w-6 h-6 text-foreground" />
                  <span className="font-semibold">Android App</span>
                </div>

                <a
                  href="https://play.google.com/store/apps/details?id=com.tonykorologos.nopooleftbehind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-muted rounded-xl p-4 mb-4"
                >
                  <img
                    src={androidQRCode}
                    alt="Android App QR Code"
                    className="w-[150px] h-[150px] bg-background border-2 border-border rounded-lg object-contain mx-auto"
                  />
                </a>

                <a
                  href="https://play.google.com/store/apps/details?id=com.tonykorologos.nopooleftbehind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-foreground text-background rounded-lg py-3 px-4 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <Smartphone size={24} />
                  <div className="text-left text-xs">
                    <div className="text-[10px] opacity-80">GET IT ON</div>
                    <div className="font-semibold text-sm">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Screenshot Carousel */}
          <div className="relative flex justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full max-w-sm">
              {/* Carousel Container */}
              <div className="relative aspect-[9/19] rounded-3xl overflow-hidden shadow-custom-lg animate-float">
                {screenshots.map((screenshot, index) => (
                  <img
                    key={index}
                    src={screenshot}
                    alt={`App Screenshot ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}
                  />
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-background/90 hover:bg-primary hover:text-primary-foreground p-2 rounded-full shadow-custom-md transition-all"
                aria-label="Previous slide"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-background/90 hover:bg-primary hover:text-primary-foreground p-2 rounded-full shadow-custom-md transition-all"
                aria-label="Next slide"
              >
                <ChevronRight size={24} />
              </button>

              {/* Dots Indicator */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                {screenshots.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-primary w-6' : 'bg-muted-foreground/30'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
