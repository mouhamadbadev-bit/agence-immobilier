import React from 'react';
import { Building2, Globe, Share2, MessageCircle, AtSign } from 'lucide-react';

export const Footer: React.FC<{ setCurrentPage: (page: string) => void }> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-[#0B1B3D] text-white border-t border-amber-500/20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Building2 className="h-7 w-7 text-amber-400" />
              <span className="text-lg font-bold tracking-wider">IMMO PRESTIGE</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Votre agence de référence pour l’achat, la vente et la location de biens immobiliers d’exception.
            </p>
            <div className="flex space-x-4 text-amber-400">
              <a href="#" className="hover:text-white transition p-2 bg-[#112a5c] rounded-lg" title="Global"><Globe className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition p-2 bg-[#112a5c] rounded-lg" title="Share"><Share2 className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition p-2 bg-[#112a5c] rounded-lg" title="Social"><MessageCircle className="h-4 w-4" /></a>
              <a href="#" className="hover:text-white transition p-2 bg-[#112a5c] rounded-lg" title="Contact"><AtSign className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li><button onClick={() => setCurrentPage('home')} className="hover:text-amber-400 transition">Accueil</button></li>
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-amber-400 transition">À propos</button></li>
              <li><button onClick={() => setCurrentPage('properties')} className="hover:text-amber-400 transition">Biens</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-amber-400 transition">Services</button></li>
              <li><button onClick={() => setCurrentPage('contact')} className="hover:text-amber-400 transition">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Nos services</h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li className="hover:text-amber-400 transition cursor-pointer">Achat & Vente</li>
              <li className="hover:text-amber-400 transition cursor-pointer">Location</li>
              <li className="hover:text-amber-400 transition cursor-pointer">Gestion locative</li>
              <li className="hover:text-amber-400 transition cursor-pointer">Conseil immobilier</li>
            </ul>
          </div>

          <div>
            <h4 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Inscrivez-vous pour recevoir nos dernières offres exclusives.</p>
            <div className="space-y-2">
              <input type="email" placeholder="Votre email" className="w-full bg-[#112a5c] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
              <button className="w-full bg-amber-500 hover:bg-amber-600 text-[#0B1B3D] font-semibold py-2.5 rounded-xl transition text-sm">S'inscrire</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 IMMO Prestige. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-gray-300 cursor-pointer">Mentions légales</span>
            <span className="hover:text-gray-300 cursor-pointer">Politique de confidentialité</span>
          </div>
        </div>
      </div>
    </footer>
  );
};