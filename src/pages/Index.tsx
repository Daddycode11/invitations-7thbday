import FloatingPetals from "@/components/FloatingPetals";
import KarumiDecorations from "@/components/KarumiDecorations";
import InvitationHero from "@/components/InvitationHero";
import PhotoSection from "@/components/PhotoSection";
import PartyDetails from "@/components/PartyDetails";
import RsvpSection from "@/components/RsvpSection";
import portraitPlaceholder from "@/assets/portrait-placeholder.png";
import candidPlaceholder from "@/assets/candid-placeholder.png";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <FloatingPetals />
      <KarumiDecorations />
      
      <main className="relative z-10">
        <InvitationHero childName="Your Child" />
        
        <PhotoSection
          title="Our Little Star"
          imageSrc={portraitPlaceholder}
          imageAlt="Birthday child portrait"
          isReversed={false}
        />
        
        <PhotoSection
          title="Joyful Moments"
          imageSrc={candidPlaceholder}
          imageAlt="Birthday child candid photo"
          isReversed={true}
        />
        
        <PartyDetails
          date="Saturday, April 15, 2025"
          time="2:00 PM - 5:00 PM"
          venue="123 Cherry Blossom Lane, Garden City"
        />
        
        <RsvpSection />
        
        <footer className="py-8 text-center text-muted-foreground text-sm">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-primary text-xl">✿</span>
            <span className="text-primary text-xl">✿</span>
            <span className="text-primary text-xl">✿</span>
          </div>
          <p>Made with love for a special celebration</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
