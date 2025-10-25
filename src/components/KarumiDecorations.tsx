const KarumiDecorations = () => {
  return (
    <>
      {/* Origami Birds - Top Right */}
      <div className="fixed top-20 right-10 z-5 opacity-20 animate-float hidden md:block">
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 10L45 25L30 40L15 25L30 10Z" fill="hsl(var(--primary))" />
          <path d="M30 40L35 50L30 55L25 50L30 40Z" fill="hsl(var(--primary))" opacity="0.6" />
        </svg>
      </div>

      {/* Origami Bird - Mid Left */}
      <div className="fixed top-1/3 left-8 z-5 opacity-15 animate-float hidden lg:block" style={{ animationDelay: "1s" }}>
        <svg width="50" height="50" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 10L45 25L30 40L15 25L30 10Z" fill="hsl(var(--accent))" />
          <path d="M30 40L35 50L30 55L25 50L30 40Z" fill="hsl(var(--accent))" opacity="0.6" />
        </svg>
      </div>

      {/* Japanese Circle Pattern - Top Left */}
      <div className="fixed top-32 left-20 z-5 opacity-10 hidden md:block">
        <div className="relative w-24 h-24">
          <div className="absolute w-16 h-16 rounded-full border-2 border-primary"></div>
          <div className="absolute w-12 h-12 rounded-full border-2 border-primary top-2 left-2"></div>
          <div className="absolute w-8 h-8 rounded-full bg-primary/20 top-4 left-4"></div>
        </div>
      </div>

      {/* Bamboo Lines - Right Side */}
      <div className="fixed bottom-1/3 right-16 z-5 opacity-10 hidden lg:block">
        <div className="flex gap-2">
          <div className="w-1 h-32 bg-gradient-to-b from-primary to-transparent rounded-full"></div>
          <div className="w-1 h-28 bg-gradient-to-b from-primary to-transparent rounded-full" style={{ marginTop: "8px" }}></div>
          <div className="w-1 h-36 bg-gradient-to-b from-primary to-transparent rounded-full"></div>
        </div>
      </div>

      {/* Minimalist Fan - Bottom Right */}
      <div className="fixed bottom-20 right-12 z-5 opacity-15 hidden md:block">
        <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M35 60 L25 20 L35 10 L45 20 L35 60Z" fill="hsl(var(--primary))" opacity="0.3" />
          <path d="M35 60 L30 20 L35 10 L40 20 L35 60Z" fill="hsl(var(--primary))" opacity="0.5" />
          <circle cx="35" cy="60" r="4" fill="hsl(var(--primary))" />
        </svg>
      </div>

      {/* Floating Dots Pattern - Bottom Left */}
      <div className="fixed bottom-40 left-12 z-5 opacity-10 hidden lg:block">
        <div className="relative w-20 h-20">
          <div className="absolute w-3 h-3 rounded-full bg-accent top-0 left-0 animate-float"></div>
          <div className="absolute w-2 h-2 rounded-full bg-primary top-4 left-8 animate-float" style={{ animationDelay: "0.5s" }}></div>
          <div className="absolute w-3 h-3 rounded-full bg-accent top-10 left-2 animate-float" style={{ animationDelay: "1s" }}></div>
          <div className="absolute w-2 h-2 rounded-full bg-primary top-14 left-12 animate-float" style={{ animationDelay: "1.5s" }}></div>
        </div>
      </div>

      {/* Zen Circle - Center Top */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-5 opacity-5 hidden md:block">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="50" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.3" />
          <circle cx="60" cy="60" r="40" stroke="hsl(var(--primary))" strokeWidth="1.5" opacity="0.5" />
        </svg>
      </div>
    </>
  );
};

export default KarumiDecorations;
