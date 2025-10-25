import { Calendar, Clock, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

interface PartyDetailsProps {
  date?: string;
  time?: string;
  venue?: string;
}

const PartyDetails = ({ 
  date = "Saturday, April 15, 2025", 
  time = "2:00 PM - 5:00 PM",
  venue = "123 Cherry Blossom Lane, Garden City"
}: PartyDetailsProps) => {
  return (
    <section className="py-16 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Celebration Details
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="p-8 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-card animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent">
              <Calendar className="w-8 h-8 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Date</h3>
              <p className="text-muted-foreground">{date}</p>
            </div>
          </Card>

          <Card className="p-8 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-card animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent">
              <Clock className="w-8 h-8 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Time</h3>
              <p className="text-muted-foreground">{time}</p>
            </div>
          </Card>

          <Card className="p-8 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent">
              <MapPin className="w-8 h-8 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Venue</h3>
              <p className="text-muted-foreground">{venue}</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PartyDetails;
