import { MapPin, Bell, CheckCircle, Smartphone, ArrowDown } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: 'Open the App',
      description: 'Launch No Poo Left Behind and see your current location on the map.',
      icon: Smartphone,
      bgColor: 'bg-primary/20',
      borderColor: 'border-primary',
      textColor: 'text-primary',
      iconBg: 'bg-primary/10',
    },
    {
      number: '2',
      title: 'Drop a Pin',
      description: 'When you leave a bag, tap "Drop Poo Pin" to save the exact GPS location and timestamp.',
      icon: MapPin,
      bgColor: 'bg-secondary/20',
      borderColor: 'border-secondary',
      textColor: 'text-secondary',
      iconBg: 'bg-secondary/10',
    },
    {
      number: '3',
      title: 'Get Reminded',
      description: 'As you walk back past the location, receive a smart notification reminder.',
      icon: Bell,
      bgColor: 'bg-accent/20',
      borderColor: 'border-accent',
      textColor: 'text-accent',
      iconBg: 'bg-accent/10',
    },
    {
      number: '4',
      title: 'Mark Retrieved',
      description: 'Tap the marker to mark it as retrieved. Watch it turn green and celebrate!',
      icon: CheckCircle,
      bgColor: 'bg-highlight/20',
      borderColor: 'border-highlight',
      textColor: 'text-highlight',
      iconBg: 'bg-highlight/10',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="mb-4 text-4xl md:text-5xl font-bold">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to never forget a cleanup again
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index}>
                <div
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`flex gap-6 md:gap-8 items-start p-6 md:p-8 rounded-2xl transition-all duration-300 hover:shadow-custom-lg hover:-translate-y-1 ${step.bgColor} border-2 ${step.borderColor}`}>
                    {/* Icon Circle */}
                    <div className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full ${step.iconBg} border-3 ${step.borderColor} flex flex-col items-center justify-center relative z-10 shadow-custom-md`}>
                      <Icon className={`w-8 h-8 md:w-10 md:h-10 mb-1 ${step.textColor}`} />
                      <span className={`text-sm font-bold ${step.textColor}`}>
                        Step {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <h3 className="text-2xl md:text-3xl font-bold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Arrow Between Steps */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-6 animate-fade-in" style={{ animationDelay: `${index * 0.1 + 0.05}s` }}>
                    <div className={`${step.iconBg} ${step.borderColor} border-2 rounded-full p-3 shadow-custom-md`}>
                      <ArrowDown className={`w-6 h-6 ${step.textColor} animate-bounce`} style={{ animationDuration: '2s' }} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
