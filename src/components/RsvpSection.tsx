import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { toast } from "sonner";

const RsvpSection = () => {
  const handleRsvp = () => {
    toast.success("Thank you! We'll reach out to you soon.", {
      description: "We're excited to celebrate with you!",
    });
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="p-12 text-center space-y-8 bg-gradient-primary border-2 shadow-elegant animate-fade-in">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-background/80 mb-4">
              <Heart className="w-10 h-10 text-primary fill-primary" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Will You Join Us?
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Your presence would make this celebration even more special. 
              Please let us know if you can attend!
            </p>
          </div>

          <Button 
            onClick={handleRsvp}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-lg rounded-full shadow-soft hover:shadow-elegant transition-all hover:scale-105"
          >
            RSVP Now
          </Button>

          <div className="pt-6 space-y-2">
            <p className="text-sm text-muted-foreground">
              Please respond by April 1st, 2025
            </p>
            <p className="text-xs text-muted-foreground">
              For any questions, feel free to reach out to us
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default RsvpSection;
