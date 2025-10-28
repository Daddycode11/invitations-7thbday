import { Sparkles } from "lucide-react";
import kurumi from "@/assets/kurumi.png";

interface InvitationHeroProps {
  childName?: string;
}

const InvitationHero = ({ childName = "Your Child" }: InvitationHeroProps) => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center py-20 px-4 sm:px-6 bg-gradient-to-b from-pink-100 via-white to-pink-200 overflow-hidden">
      {/* Floating Kurumi Petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="animate-float-petal absolute text-pink-300 text-3xl" style={{ top: '10%', left: '20%' }}>❀</div>
        <div className="animate-float-petal absolute text-pink-400 text-4xl" style={{ top: '45%', left: '70%' }}>✿</div>
        <div className="animate-float-petal absolute text-pink-200 text-5xl" style={{ top: '80%', left: '30%' }}>❀</div>
      </div>

      {/* Glowing background aura */}
      <div className="absolute -top-10 -left-10 w-56 h-56 sm:w-60 sm:h-60 bg-pink-200 blur-3xl opacity-40 rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-72 sm:h-72 bg-purple-200 blur-3xl opacity-40 rounded-full animate-pulse-slow delay-300"></div>

      {/* Kurumi Cartoon top-right */}
      <img
        src={kurumi}
        alt="Kurumi Cartoon"
        className="absolute top-4 right-4 w-20 h-20 sm:w-24 sm:h-24 animate-bounce-slow z-20"
      />

      {/* Main Content */}
      <div className="text-center max-w-3xl mx-auto space-y-6 relative z-10 animate-fade-in-slow">
        {/* Sparkle Header */}
        <div className="inline-flex items-center gap-2 sm:gap-3 text-pink-600 mb-4 animate-float-slow">
          <Sparkles className="w-5 h-5 animate-twinkle text-pink-500" />
          <span className="text-sm sm:text-base tracking-[0.25em] uppercase font-semibold text-pink-500 drop-shadow-sm">
            You’re Invited!
          </span>
          <Sparkles className="w-5 h-5 animate-twinkle delay-200 text-pink-500" />
        </div>

        {/* Main Anime-Style Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-400 drop-shadow-lg animate-slide-up font-[Poppins]">
          {childName[0]}<span className="text-pink-400 animate-bounce-slow">☆</span>{childName.slice(1)}’s
        </h1>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-700 animate-slide-up delay-200">
          7th Birthday Celebration 🎀
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 max-w-lg sm:max-w-xl mx-auto animate-fade-in-delay italic font-light text-sm sm:text-base">
          Step into a world of sparkles, smiles, and friendship — we can’t wait to see you there!
        </p>
      </div>
    </section>
  );
};

export default InvitationHero;
