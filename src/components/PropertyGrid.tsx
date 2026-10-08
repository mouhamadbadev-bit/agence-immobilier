import React from 'react';
import {type Property } from '../types/property';
import { PropertyCard } from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  onSelectProperty: (id: string) => void;
  onViewAll?: () => void;
}

export const PropertyGrid: React.FC<PropertyGridProps> = ({ properties, onSelectProperty, onViewAll }) => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-amber-600 font-semibold tracking-widest uppercase text-xs block mb-2">
              NOS BIENS EN VEDETTE
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1B3D]">
              Découvrez nos propriétés en vedette
            </h2>
          </div>
          {onViewAll && (
            <button 
              onClick={onViewAll}
              className="hidden sm:block bg-[#0B1B3D] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-amber-500 hover:text-[#0B1B3D] transition"
            >
              Voir tous les biens
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.map((prop) => (
            <PropertyCard key={prop.id} property={prop} onSelect={onSelectProperty} />
          ))}
        </div>
      </div>
    </section>
  );
};