import { MapPin, Bell, Smartphone, Lock, Zap, Navigation } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'GPS Pin Dropping',
      description: 'Tap once to drop a precise GPS marker where you leave a bag. Simple, fast, and accurate.',
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: 'Smart Reminders',
      description: 'Get gentle notifications when you\'re within ~50 meters of an unretrieved pin.',
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Offline-First',
      description: 'Works perfectly without internet. All pins saved locally on your device.',
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Privacy Focused',
      description: 'No account required. Your location data stays on your device, always.',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description: 'Designed for outdoor simplicity. Clean interface optimized for quick use.',
    },
    {
      icon: <Navigation className="w-8 h-8" />,
      title: 'Trail-Friendly',
      description: 'Perfect for hikers, trail runners, and daily dog walkers in any terrain.',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 gradient-feature">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">Why You'll Love It</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built for responsible dog owners who explore the outdoors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-custom-md hover:shadow-custom-lg transition-all hover:-translate-y-1 border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
