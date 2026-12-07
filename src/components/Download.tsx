import { Apple, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import iosQRCode from '@/assets/ios-qrcode.png';
import androidQRCode from '@/assets/android-qrcode.png';

const Download = () => {
  return (
    <section id="download" className="py-20 px-4 gradient-hero">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-primary-foreground">Get Started Today</h2>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Available for iOS and Android. Download now and never leave a bag behind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* iOS */}
          <div className="bg-background/95 backdrop-blur rounded-3xl p-8 shadow-custom-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 p-4 rounded-2xl">
                <Apple className="w-12 h-12 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">iOS</h3>
                <p className="text-muted-foreground">iPhone & iPad</p>
              </div>
            </div>

            <a
              href="https://apps.apple.com/us/app/no-poo-left-behind/id6756034871"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-muted rounded-2xl p-8 mb-6"
            >
              <img
                src={iosQRCode}
                alt="iOS App QR Code"
                className="w-[300px] h-[300px] bg-card border-4 border-border rounded-xl object-contain mx-auto"
              />
            </a>

            <a
              href="https://apps.apple.com/us/app/no-poo-left-behind/id6756034871"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-foreground text-background hover:bg-foreground/90 h-14 text-lg rounded-md flex items-center justify-center gap-2"
            >
              <Apple className="mr-1" size={24} />
              <span>Download on App Store</span>
            </a>
          </div>

          {/* Android */}
          <div className="bg-background/95 backdrop-blur rounded-3xl p-8 shadow-custom-lg">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-secondary/10 p-4 rounded-2xl">
                <Smartphone className="w-12 h-12 text-secondary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Android</h3>
                <p className="text-muted-foreground">All devices</p>
              </div>
            </div>

            <a
              href="https://play.google.com/store/apps/details?id=com.tonykorologos.nopooleftbehind"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-muted rounded-2xl p-8 mb-6"
            >
              <img
                src={androidQRCode}
                alt="Android App QR Code"
                className="w-[300px] h-[300px] bg-card border-4 border-border rounded-xl object-contain mx-auto"
              />
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.tonykorologos.nopooleftbehind"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-foreground text-background hover:bg-foreground/90 h-14 text-lg rounded-md flex items-center justify-center gap-2"
            >
              <Smartphone className="mr-2" size={24} />
              Get it on Google Play
            </a>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-primary-foreground/80 mb-4">Compatible with iOS 14+ and Android 8+</p>
          <p className="text-sm text-primary-foreground/70">
            Requires Location and Notifications permissions for full functionality
          </p>
        </div>
      </div>
    </section>
  );
};

export default Download;
