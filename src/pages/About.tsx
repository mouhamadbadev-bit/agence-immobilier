import React from 'react';
import { Statistics } from '../components/Statistics';
import { Users, HeartHandshake } from 'lucide-react';

interface AboutProps {
  onNavigateContact?: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateContact }) => {
  return (
    <div className="bg-white">
      <div className="bg-[#0B1B3D] text-white py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs block mb-2">Accueil &gt; À propos</span>
          <h1 className="text-4xl font-bold">À propos de nous</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="text-amber-600 font-semibold tracking-widest uppercase text-xs block mb-2">QUI SOMMES-NOUS ?</span>
            <h2 className="text-3xl font-bold text-[#0B1B3D] mb-6">Votre partenaire immobilier de confiance</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              IMMO Prestige est une agence immobilière spécialisée dans le haut de gamme. Depuis plus de 10 ans, nous mettons notre expertise et notre connaissance du marché à votre disposition pour vous offrir les meilleures opportunités.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-[#0B1B3D] text-sm">Équipe professionnelle</h4>
                  <p className="text-gray-500 text-xs">Experts à votre écoute</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <HeartHandshake className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-[#0B1B3D] text-sm">Accompagnement</h4>
                  <p className="text-gray-500 text-xs">Suivi personnalisé</p>
                </div>
              </div>
            </div>

            {onNavigateContact && (
              <button 
                onClick={onNavigateContact}
                className="bg-amber-500 hover:bg-amber-600 text-[#0B1B3D] font-semibold px-6 py-3 rounded-xl transition text-sm shadow"
              >
                Nous contacter
              </button>
            )}
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl h-96">
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000" 
              alt="Intérieur luxueux" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <Statistics />
    </div>
  );
};