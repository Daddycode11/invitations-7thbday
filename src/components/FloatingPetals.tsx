import { useEffect, useState } from "react";
import cherryBlossom from "@/assets/cherry-blossom.png";

interface Petal {
  id: number;
  left: number;
  animationDelay: number;
  animationDuration: number;
  size: number;
}

const FloatingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 8,
      animationDuration: 8 + Math.random() * 4,
      size: 20 + Math.random() * 20,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((petal) => (
        <img
          key={petal.id}
          src={cherryBlossom}
          alt=""
          className="absolute opacity-30 animate-float-slow"
          style={{
            left: `${petal.left}%`,
            top: "-50px",
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDelay: `${petal.animationDelay}s`,
            animationDuration: `${petal.animationDuration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingPetals;
