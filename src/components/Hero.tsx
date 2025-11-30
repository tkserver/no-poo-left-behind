import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import appScreen1 from '@/assets/app-screen-1.png';
import appScreen2 from '@/assets/app-screen-2.png';
import appScreen3 from '@/assets/app-screen-3.png';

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
    <section className="pt-32 pb-20 px-4 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="animate-fade-in-up">
            <h1 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Never Forget a Bag Again
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Your trail-friendly companion for responsible dog walking. Drop a GPS pin wherever you leave a poo bag, and get a gentle reminder to pick it up as you pass by later.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-custom-lg text-lg px-8"
              >
                Download Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8"
              >
                Learn More
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-primary text-2xl">✓</span>
                <span>Offline-first</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-2xl">✓</span>
                <span>Privacy-focused</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary text-2xl">✓</span>
                <span>Smart reminders</span>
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
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                      index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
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
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentSlide ? 'bg-primary w-6' : 'bg-muted-foreground/30'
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
