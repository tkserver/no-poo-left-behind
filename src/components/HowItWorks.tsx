const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      title: 'Open the App',
      description: 'Launch No Poo Left Behind and see your current location on the map.',
      color: 'primary',
    },
    {
      number: '2',
      title: 'Drop a Pin',
      description: 'When you leave a bag, tap "Drop Poo Pin" to save the exact GPS location and timestamp.',
      color: 'secondary',
    },
    {
      number: '3',
      title: 'Get Reminded',
      description: 'As you walk back past the location, receive a smart notification reminder.',
      color: 'accent',
    },
    {
      number: '4',
      title: 'Mark Retrieved',
      description: 'Tap the marker to mark it as retrieved. Watch it turn green and celebrate!',
      color: 'highlight',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to never forget a bag again
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-full bg-border" />
              )}

              <div className="flex gap-6 items-start">
                {/* Step Number Circle */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-${step.color}/10 border-2 border-${step.color} flex items-center justify-center relative z-10`}>
                  <span className={`text-2xl font-bold text-${step.color}`}>
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
