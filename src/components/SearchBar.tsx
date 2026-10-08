import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface SearchFilters {
  transaction: string;
  location: string;
  type: string;
  maxBudget: string;
  bedrooms: string;
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [transaction, setTransaction] = useState('À vendre');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [maxBudget, setMaxBudget] = useState('100000000 FCFA');
  const [bedrooms, setBedrooms] = useState('');

  const handleSearchClick = () => {
    onSearch({ transaction, location, type, maxBudget, bedrooms });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="flex space-x-6 border-b border-gray-100 pb-4 mb-6 text-sm font-medium">
          {['À vendre', 'À louer', 'Neuf', 'Prestige'].map((tab) => (
            <button
              key={tab}
              onClick={() => setTransaction(tab)}
              className={`pb-1 transition ${transaction === tab ? 'text-[#0B1B3D] border-b-2 border-amber-500 font-bold' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Localisation</label>
            <input 
              type="text" 
              placeholder="Ville, quartier..." 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Type de bien</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
            >
              <option value="">Tous les types</option>
              <option value="Villa">Villa</option>
              <option value="Appartement">Appartement</option>
              <option value="Maison">Maison</option>
              <option value="Résidence">Résidence</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Chambres</label>
            <input 
              type="text" 
              placeholder="Ex: 3" 
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Budget max</label>
            <input 
              type="text" 
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-end">
            <button 
              onClick={handleSearchClick}
              className="w-full bg-[#0B1B3D] hover:bg-[#112a5c] text-white font-semibold rounded-xl px-6 py-3 flex items-center justify-center space-x-2 transition shadow"
            >
              <Search className="h-4 w-4 text-amber-400" />
              <span>Rechercher</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};