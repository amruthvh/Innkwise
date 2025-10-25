export function FounderNote() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">
              A Note From Our Founder
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Founder Image */}
            <div className="lg:col-span-1 flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 rounded-full overflow-hidden shadow-xl">
                  <img
                    src="/Images/profilePic.png"
                    alt="Amruthashwa, Founder of Innkwise-AI"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Gradient border effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 p-1 -z-10">
                  <div className="w-full h-full rounded-full bg-white"></div>
                </div>
              </div>
            </div>

            {/* Founder Message */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-4 text-lg">
                <p>
                  Hi, I'm{" "}
                  <span className="font-medium text-purple-600">Amruth</span>—
                  filmmaker, writer, engineer and founder of Innkwise-AI. I’m
                  building Innkwise to help creators turn raw ideas into
                  powerful stories faster. As someone who’s constantly writing
                  and directing, I know how tough it can be to find the right
                  words that truly connect.
                </p>
                <p>
                  {" "}
                  With Innkwise-AI, I’m making storytelling effortless — so
                  creators can spend less time stuck on scripts and more time
                  doing what they love creating. Join the Waitlist and be part
                  of the next wave of storytelling
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
