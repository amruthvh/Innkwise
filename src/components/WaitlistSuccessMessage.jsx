import React from "react";
import { Button } from "./UI/Button"; // Assuming you're using a custom Button component
import { useNavigate } from "react-router-dom";

export default function WaitlistSuccessMessage() {
  const navigate = useNavigate();
  const handleSeeHowItWorks = () => {
    navigate("/", { state: { scrollTo: "howItWorks" } });
  };
  return (
    <section className="py-16 bg-[#FAFAF6] flex justify-center">
      <div className="max-w-xl w-full bg-white shadow-md rounded-xl p-8 text-center border border-gray-200">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold flex justify-center items-center gap-2 mb-4">
          <span role="img" aria-label="sparkles">
            ✨
          </span>
          Join the Waitlist for Early Access
        </h2>

        {/* Subheading */}
        <p className="text-gray-600 mb-8">
          Be among the first creators to try Innkwise-AI and shape the future of
          AI-powered content creation.
        </p>

        {/* Confirmation Message */}
        <div className="text-center space-y-2 mb-8">
          <p className="text-xl font-semibold">
            You're on the list!{" "}
            <span role="img" aria-label="party">
              🎉
            </span>
          </p>
          <p className="text-gray-600">
            Thanks for your interest. We’ll email you as soon as early access
            opens up.
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={handleSeeHowItWorks}
          className="bg-white text-gray-800 border border-gray-300 hover:bg-gray-100 transition"
        >
          See how it works
        </Button>
      </div>
    </section>
  );
}
