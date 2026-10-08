import React from 'react';

interface HeroProps {
  onExplore: () => void;
  onContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onContact }) => {
  return (
    <div className="relative bg-[#0B1B3D] text-white py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Villa" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0B1B3D] via-[#0B1B3D]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-amber-400 font-semibold tracking-widest uppercase text-xs block mb-3">
            BIENVENUE CHEZ IMMO PRESTIGE
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            Trouvez la propriété <br />de vos rêves
          </h1>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Nous vous accompagnons dans la recherche, l’achat ou la location de biens immobiliers d’exception.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onExplore}
              className="bg-amber-500 hover:bg-amber-600 text-[#0B1B3D] font-bold px-8 py-3.5 rounded-lg shadow-lg transition duration-200"
            >
              Découvrir nos biens
            </button>
            <button 
              onClick={onContact}
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-lg transition duration-200 flex items-center space-x-2"
            >
              <span>Nous contacter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};