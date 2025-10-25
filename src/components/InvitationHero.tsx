import { Sparkles } from "lucide-react";

interface InvitationHeroProps {
  childName?: string;
}

const InvitationHero = ({ childName = "Your Child" }: InvitationHeroProps) => {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center py-16 px-4 bg-gradient-subtle">
      <div className="text-center max-w-3xl mx-auto space-y-6 animate-fade-in">
        <div className="inline-flex items-center gap-2 text-primary mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm tracking-widest uppercase">Karumi Celebration</span>
          <Sparkles className="w-5 h-5" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
          {childName}'s
          <br />
          <span className="bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
            7th Birthday
          </span>
        </h1>
        
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
          Join us for a day of joy, lightness, and beautiful moments
        </p>
        
        <div className="flex items-center justify-center gap-4 pt-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary"></div>
          <span className="text-primary text-2xl">✿</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary"></div>
        </div>
      </div>
    </section>
  );
};

export default InvitationHero;
