import { useState } from "react";
import FloatingPetals from "@/components/FloatingPetals";
import KarumiDecorations from "@/components/KarumiDecorations";
import InvitationHero from "@/components/InvitationHero";
import PhotoSection from "@/components/PhotoSection";
import PartyDetails from "@/components/PartyDetails";
import RsvpSection from "@/components/RsvpSection";
import portraitPlaceholder from "@/assets/portrait-placeholder.png";
import candidPlaceholder from "@/assets/candid-placeholder.png";
import kurumi from "@/assets/kurumi.png";

const Index = () => {
  const [showContent, setShowContent] = useState(false);
  const [explode, setExplode] = useState(false);

  const handleTap = () => {
    setExplode(true);
    setTimeout(() => setShowContent(true), 800);
  };

  const celebrationCards = [
    {
      title: "7th Bills",
      icon: "📜",
      items: [
        "Ninang - Caryl Ulay",
        "Ninang - Mayflor Jarminan",
        "Ninang - Maddonna Leobrera",
        "Ninang - Lovely Bueno",
        "Ninang - Rosegie Zurieta",
        "Ninong - Jowel Paña",
        "Tita Ninang - Ezile Jane Aguilar",
      ],
    },
    {
      title: "7th Shoes",
      icon: "👟",
      items: [
        "Tita Jelaida Perez",
        "Tita Neva Jean Perez",
        "Tita Raquel Manalastas",
        "Tito Jimboy Muñez",
        "Jenny Ann Hizon",
        "Hailey Solinap",
        "Crizel Queen Peñaflor",
      ],
    },
    {
      title: "7th Gifts",
      icon: "🎁",
      items: [
        "Ninong - Jushua Durante",
        "Ninang - Marinhel Obsanga",
        "Ninong - Jefferson Martizano",
        "Clarrisa Floro",
        "Khezia Cañares",
        "Annabelle Ronquillo",
        "Ma'am Vanessa Rivero",
      ],
    },
    {
      title: "7th Dress",
      icon: "👗",
      items: [
        "Gea Hayawon",
        "Ashvy Perez",
        "Shainah Sora",
        "Edria Ladringan",
        "Savannah Ladringan",
        "Briana Calay",
        "Agatha Tanglao",
      ],
    },
    {
      title: "7th Dance",
      icon: "💃",
      items: [
        "Alfred Ulay",
        "Miguel Palomino",
        "AJ Ronquillo",
        "Marcos Maverick Gallardo",
        "Ajhay Candelario",
        "Calvin Keiper Leobrera",
        "Kent Johann Hizon",
      ],
    },
    {
      title: "7th Message",
      icon: "💌",
      items: [
        "Papa Vincent Apolinario",
        "Daddy Henry Mirasol",
        "Daddy Eduardo Ladringan",
        "Nanay Aida Perez",
        "Nanay Jenneth Aguilar",
        "Lola Yolanda Apolinario",
        "Lola Cresilda Apolinario",
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <FloatingPetals />
      <KarumiDecorations />

      {/* Splash Invitation */}
      {!showContent && (
        <div className="absolute inset-0 flex items-center justify-center z-50">
          {explode && (
            <>
              {[...Array(15)].map((_, i) => (
                <span
                  key={i}
                  className={`absolute text-pink-300 text-2xl animate-fly-${i % 5}`}
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `translate(-50%, -50%) rotate(${i * 24}deg)`,
                  }}
                >
                  ✿
                </span>
              ))}
              {[...Array(10)].map((_, i) => (
                <span
                  key={i}
                  className={`absolute text-yellow-300 text-xl animate-fly-${i % 3}`}
                  style={{
                    top: "50%",
                    left: "50%",
                    transform: `translate(-50%, -50%) rotate(${i * 36}deg)`,
                  }}
                >
                  ✨
                </span>
              ))}
            </>
          )}

          {/* Invitation Card */}
          <div
            onClick={handleTap}
            className={`relative bg-white border-2 border-pink-200 rounded-3xl shadow-2xl w-72 sm:w-96 p-8 flex flex-col items-center justify-center cursor-pointer
              transform transition-transform duration-700 hover:scale-105 ${
                explode ? "animate-card-explode" : "animate-card-bounce"
              }`}
          >
            <img
              src={kurumi}
              alt="Kurumi"
              className="absolute -top-6 -right-6 w-24 h-24 animate-bounce-slow"
            />

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-pink-500 text-center mb-2 animate-slide-up">
              You’re Invited!
            </h1>

            <p className="text-gray-500 text-center mb-4 text-sm italic animate-fade-in-delay">
              Tap anywhere on the card ✨
            </p>

            <p className="text-gray-700 text-center max-w-sm sm:max-w-md animate-fade-in-delay">
              Join us for Vinice’s 7th Birthday Celebration 🎀
            </p>
          </div>
        </div>
      )}

      {/* Main Content */}
      {showContent && (
        <main className="relative z-10 animate-fade-in">
          <InvitationHero childName="Vinice" />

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
            date="Monday, November 3, 2025"
            time="4:00 PM - 7:00 PM"
            venue="Niyayos 1 Poblacion Calintaan Occidental, Mindoro"
          />

          {/* 7th Items Card List */}
          <section className="mt-8 px-4 sm:px-8 font-poppins">
            <h2 className="text-3xl font-bold text-center mb-6 text-pink-600 animate-fade-in">
              7th Celebration List
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {celebrationCards.map((card) => (
                <div
                  key={card.title}
                  className="relative bg-card/70 backdrop-blur-lg rounded-xl p-6 shadow-lg flex flex-col gap-4 hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 animate-fade-in"
                >
                  <img
                    src={kurumi}
                    alt="Kurumi"
                    className="absolute top-2 right-2 w-16 h-16 animate-bounce-slow"
                  />

                  <div className="flex items-center gap-4">
                    <div className="text-4xl animate-bounce">{card.icon}</div>
                    <div>
                      <div className="text-lg font-semibold">{card.title}</div>
                    </div>
                  </div>

                  <ul className="mt-3 text-base text-gray-700 pl-10 list-disc space-y-1">
                    {card.items.map((item, idx) => (
                      <li key={idx} className="animate-fade-in-slow">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <RsvpSection />
        </main>
      )}

      {/* Animations */}
      <style>{`
        @keyframes card-bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-card-bounce { animation: card-bounce 1s infinite; }

        @keyframes card-explode {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(0) rotateY(45deg); opacity: 0; }
        }
        .animate-card-explode { animation: card-explode 0.8s forwards; }

        @keyframes fly-0 { 0% { transform: translate(-50%, -50%); } 100% { transform: translate(-200px,-300px) rotate(360deg); opacity:0; } }
        @keyframes fly-1 { 0% { transform: translate(-50%, -50%); } 100% { transform: translate(180px,-250px) rotate(360deg); opacity:0; } }
        @keyframes fly-2 { 0% { transform: translate(-50%, -50%); } 100% { transform: translate(-150px,-200px) rotate(360deg); opacity:0; } }
        @keyframes fly-3 { 0% { transform: translate(-50%, -50%); } 100% { transform: translate(150px,-180px) rotate(360deg); opacity:0; } }
        @keyframes fly-4 { 0% { transform: translate(-50%, -50%); } 100% { transform: translate(0px,-300px) rotate(360deg); opacity:0; } }
        .animate-fly-0 { animation: fly-0 0.8s forwards; }
        .animate-fly-1 { animation: fly-1 0.8s forwards; }
        .animate-fly-2 { animation: fly-2 0.8s forwards; }
        .animate-fly-3 { animation: fly-3 0.8s forwards; }
        .animate-fly-4 { animation: fly-4 0.8s forwards; }

        @keyframes slide-up { 0% { opacity:0; transform:translateY(20px);} 100% { opacity:1; transform:translateY(0);} }
        .animate-slide-up { animation: slide-up 0.6s forwards; }

        @keyframes fade-in-delay { 0% { opacity:0; } 100% { opacity:1; } }
        .animate-fade-in-delay { animation: fade-in-delay 1s forwards; }

        @keyframes fade-in { 0% { opacity:0; } 100% { opacity:1; } }
        .animate-fade-in { animation: fade-in 0.8s forwards; }

        @keyframes bounce-slow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .animate-bounce-slow { animation: bounce-slow 2s infinite; }

        @keyframes fade-in-slow { 0% { opacity:0; } 100% { opacity:1; } }
        .animate-fade-in-slow { animation: fade-in-slow 1.5s forwards; }
      `}</style>
    </div>
  );
};

export default Index;
