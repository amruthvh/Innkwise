import React from "react";
import { Edit3, Zap, Share2 } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Edit3,
      title: "Type Your Idea",
      description: "Enter topic, select platform, tone, and video length.",
    },
    {
      icon: Zap,
      title: "Generate Script",
      description: "AI creates a polished Hook, Body, and CTA for you.",
    },
    {
      icon: Share2,
      title: "Publish Faster",
      description: "Copy, export, and share your content instantly.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-4">
            Your Script in 3 Simple Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={index} className="text-center space-y-6 relative">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white mb-4">
                  <span className="font-medium">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white shadow-sm">
                  <IconComponent className="w-6 h-6 text-purple-600" />
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Arrow connector (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <div className="flex items-center justify-center">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-purple-300 to-blue-300"></div>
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
