import React from 'react';
import { Building2 } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  onSelectProperty?: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="bg-[#0B1B3D] text-white sticky top-0 z-50 shadow-md border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setCurrentPage('home')}
        >
          <Building2 className="h-8 w-8 text-amber-400" />
          <div>
            <span className="text-xl font-bold tracking-wider block">IMMO PRESTIGE</span>
            <span className="text-[10px] text-amber-400 tracking-widest uppercase">Agence Immobilière</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <button 
            onClick={() => setCurrentPage('home')} 
            className={`hover:text-amber-400 transition ${currentPage === 'home' ? 'text-amber-400 border-b-2 border-amber-400 pb-1' : ''}`}
          >
            Accueil
          </button>
          <button 
            onClick={() => setCurrentPage('about')} 
            className={`hover:text-amber-400 transition ${currentPage === 'about' ? 'text-amber-400 border-b-2 border-amber-400 pb-1' : ''}`}
          >
            À propos
          </button>
          <button 
            onClick={() => setCurrentPage('properties')} 
            className={`hover:text-amber-400 transition ${currentPage === 'properties' || currentPage === 'details' ? 'text-amber-400 border-b-2 border-amber-400 pb-1' : ''}`}
          >
            Biens
          </button>
          <button onClick={() => setCurrentPage('services')} className="hover:text-amber-400 transition">
            Services
          </button>
          <button onClick={() => setCurrentPage('contact')} className="hover:text-amber-400 transition">
            Blog
          </button>
          <button 
            onClick={() => setCurrentPage('contact')} 
            className={`hover:text-amber-400 transition ${currentPage === 'contact' ? 'text-amber-400 border-b-2 border-amber-400 pb-1' : ''}`}
          >
            Contact
          </button>
        </nav>

        <div>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-amber-500 hover:bg-amber-600 text-[#0B1B3D] font-semibold px-5 py-2.5 rounded-lg shadow transition duration-200"
          >
            Nous contacter
          </button>
        </div>
      </div>
    </header>
  );
};