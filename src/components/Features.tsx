import { MapPin, Bell, Smartphone, Lock, Zap, Navigation } from 'lucide-react';

const Features = () => {
  const features = [
    {
      Icon: MapPin,
      bg: 'bg-emerald-500/15',
      text: 'text-emerald-600',
      title: 'GPS Pin Dropping',
      description: 'Tap once to drop a precise GPS marker where you leave a bag. Simple, fast, and accurate.',
    },
    {
      Icon: Bell,
      bg: 'bg-amber-500/15',
      text: 'text-amber-600',
      title: 'Smart Reminders',
      description: 'Get gentle notifications when you\'re within ~50 meters of an unretrieved pin.',
    },
    {
      Icon: Smartphone,
      bg: 'bg-sky-500/15',
      text: 'text-sky-600',
      title: 'Offline-First',
      description: 'Works perfectly without internet. All pins saved locally on your device.',
    },
    {
      Icon: Lock,
      bg: 'bg-rose-500/15',
      text: 'text-rose-600',
      title: 'Privacy Focused',
      description: 'No account required. Your location data stays on your device, always.',
    },
    {
      Icon: Zap,
      bg: 'bg-orange-500/15',
      text: 'text-orange-600',
      title: 'Lightning Fast',
      description: 'Designed for outdoor simplicity. Clean interface optimized for quick use.',
    },
    {
      Icon: Navigation,
      bg: 'bg-indigo-500/15',
      text: 'text-indigo-600',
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
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${feature.bg} ${feature.text}`}>
                <feature.Icon className="w-8 h-8 drop-shadow-sm" />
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
