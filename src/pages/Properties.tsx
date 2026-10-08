import React, { useState } from 'react';
import { PROPERTIES } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { Filter } from 'lucide-react';

interface PropertiesProps {
  onSelectProperty: (id: string) => void;
}

export const Properties: React.FC<PropertiesProps> = ({ onSelectProperty }) => {
  const [selectedType, setSelectedType] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState('');
  const [locationQuery, setLocationQuery] = useState('');

  const filteredProperties = PROPERTIES.filter(p => {
    if (selectedType && p.type !== selectedType) return false;
    if (selectedTransaction && p.transaction !== selectedTransaction) return false;
    if (locationQuery && !p.location.toLowerCase().includes(locationQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#0B1B3D] text-white py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs block mb-2">Accueil &gt; Nos biens</span>
          <h1 className="text-4xl font-bold">Nos biens</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filter Sidebar */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit space-y-6">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-4">
              <Filter className="h-5 w-5 text-amber-500" />
              <h3 className="font-bold text-[#0B1B3D]">Affiner votre recherche</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Type de bien</label>
              <select 
                value={selectedType} 
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              >
                <option value="">Tous les types</option>
                <option value="Villa">Villa</option>
                <option value="Appartement">Appartement</option>
                <option value="Maison">Maison</option>
                <option value="Résidence">Résidence</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Transaction</label>
              <select 
                value={selectedTransaction} 
                onChange={(e) => setSelectedTransaction(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              >
                <option value="">Toutes</option>
                <option value="À VENDRE">À Vendre</option>
                <option value="À LOUER">À Louer</option>
                <option value="NEUF">Neuf</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Localisation</label>
              <input 
                type="text" 
                placeholder="Ex: Dakar, Saly..." 
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <button 
              onClick={() => { setSelectedType(''); setSelectedTransaction(''); setLocationQuery(''); }}
              className="w-full bg-[#0B1B3D] text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-amber-500 hover:text-[#0B1B3D] transition"
            >
              Réinitialiser les filtres
            </button>
          </div>

          {/* Listing Grid */}
          <div className="lg:col-span-3">
            {filteredProperties.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-gray-100 text-gray-500">
                Aucun bien ne correspond à vos critères de recherche.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map(property => (
                  <PropertyCard key={property.id} property={property} onSelect={onSelectProperty} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};