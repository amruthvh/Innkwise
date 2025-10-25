import { Puzzle, Palette, Target, Clock, Lightbulb } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Puzzle,
      title: "Smart Script Builder",
      description: "Create platform-ready scripts with structure.",
    },
    {
      icon: Palette,
      title: "Tone Control",
      description: "Choose Funny, Witty, Serious, Inspirational, or Edgy.",
    },
    {
      icon: Target,
      title: "Platform Fit",
      description: "Optimized for YouTube & Instagram videos.",
    },
    {
      icon: Clock,
      title: "Save Hours",
      description: "Reduce scripting time from hours to seconds.",
    },
    {
      icon: Lightbulb,
      title: "Creative Boost",
      description: "Never run out of engaging hooks and ideas.",
    },
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-4">
            Why Creators Choose Innkwise-AI
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 group-hover:from-purple-200 group-hover:to-blue-200 transition-colors">
                    <IconComponent className="w-6 h-6 text-purple-600" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl">{feature.title}</h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
