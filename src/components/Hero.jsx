import React from "react";
import { Button } from "./UI/Button";

const Hero = ({ scrollToWaitlist }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-white py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-center items-center">
          <div className="space-y-8 max-w-1xl text-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl tracking-tight">
                Turn Ideas into{" "}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Viral Scripts
                </span>{" "}
                in Minutes
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto">
                Stop spending hours scripting. Innkwise-AI helps YouTubers,
                Instagram creators, and marketers generate engaging hooks, body
                content, and CTAs instantly — so you can focus on creating, not
                writing.
              </p>
            </div>

            <div className="space-y-4 flex justify-center items-center flex-col">
              <Button
                size="lg"
                className="h-14 px-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                onClick={scrollToWaitlist}
              >
                Join the Waitlist
              </Button>
              <p className="text-sm text-muted-foreground">
                Early access is limited — secure your spot today.
              </p>
              <p className="max-w-2xl text-4xl lg:text-3xl tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                2,000+ creators have already joined the Innkwise AI waitlist —
                don’t get left behind.
              </p>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-2xl text-muted-foreground mb-2">
                Built with cutting-edge AI. Designed for creators like you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
