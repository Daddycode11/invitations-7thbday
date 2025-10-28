import { useEffect, useRef } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import kurumi from "@/assets/kurumi.png";
import mapboxgl from "mapbox-gl";

// Add your Mapbox access token
mapboxgl.accessToken = "YOUR_MAPBOX_ACCESS_TOKEN";

interface PartyDetailsProps {
  date?: string;
  time?: string;
  venue?: string;
}
const PartyDetails = ({
  date = "Monday, November 3, 2025",
  time = "4:00 PM - 7:00 PM",
  venue = "Niyayos 1 Calintaan Occidental, Mindoro",
}: PartyDetailsProps) => {
  // Google Maps iframe source
  const mapSrc =
    "https://www.google.com/maps?q=Niyayos+1+Calintaan+Occidental,+Mindoro&output=embed";

  return (
    <section className="relative py-16 px-4 bg-secondary/30 overflow-hidden rounded-3xl shadow-lg">
      {/* Animated Kurumi Cartoon */}
      <img
        src={kurumi}
        alt="Kurumi"
        className="absolute top-4 right-4 w-24 h-24 animate-bounce-slow"
      />

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Celebration Details
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full mx-auto"></div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {/* Date Card */}
          <Card className="relative p-8 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-gradient-to-br from-pink-200/50 to-pink-300/30 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent shadow-md animate-bounce">
              <Calendar className="w-10 h-10 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Date</h3>
              <p className="text-muted-foreground">{date}</p>
            </div>
          </Card>

          {/* Time Card */}
          <Card
            className="relative p-8 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-gradient-to-br from-green-200/50 to-green-300/30 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent shadow-md animate-bounce">
              <Clock className="w-10 h-10 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Time</h3>
              <p className="text-muted-foreground">{time}</p>
            </div>
          </Card>

          {/* Venue Card with embedded Google Map */}
          <Card
            className="relative p-4 text-center space-y-4 border-2 hover:shadow-soft transition-all hover:-translate-y-1 bg-gradient-to-br from-blue-200/50 to-blue-300/30 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent shadow-md animate-bounce mx-auto">
              <MapPin className="w-10 h-10 text-accent-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Venue</h3>
              <p className="text-muted-foreground">{venue}</p>
            </div>

            {/* Embedded Google Map */}
            <iframe
              src={mapSrc}
              className="w-full h-48 mt-4 rounded-xl shadow-md border-2 border-blue-200"
              allowFullScreen
              loading="lazy"
              title="Venue Map"
            />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PartyDetails;
