import React from 'react';
import {type  Property } from '../types/property';
import { Bed, Bath, Maximize } from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(property.id)}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 cursor-pointer flex flex-col group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.imageUrl} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase text-white shadow ${property.transaction === 'À VENDRE' ? 'bg-[#0B1B3D]' : property.transaction === 'À LOUER' ? 'bg-amber-600' : 'bg-emerald-600'}`}>
          {property.transaction}
        </span>
      </div>

      <div className="p-6 flex flex-col  grow justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#0B1B3D] mb-1 group-hover:text-amber-600 transition">
            {property.title}
          </h3>
          <p className="text-gray-500 text-sm mb-4">{property.location}</p>

          <div className="flex items-center justify-between text-gray-600 text-xs py-3 border-t border-b border-gray-100 mb-4">
            <div className="flex items-center space-x-1">
              <Bed className="h-4 w-4 text-amber-500" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Bath className="h-4 w-4 text-amber-500" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Maximize className="h-4 w-4 text-amber-500" />
              <span>{property.surface} m²</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xl font-extrabold text-[#0B1B3D]">
            {property.price.toLocaleString()} FCFA {property.priceUnit || ''}
          </span>
        </div>
      </div>
    </div>
  );
};