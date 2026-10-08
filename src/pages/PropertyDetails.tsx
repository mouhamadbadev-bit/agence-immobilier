import React from 'react';
import { ArrowLeft, MapPin, Bed, Bath, Square, CheckCircle } from 'lucide-react';
import {type Property } from '../types/property';

interface PropertyDetailsProps {
  property: Property;
  onBack: () => void;
}

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property, onBack }) => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bouton Retour */}
        <button
          onClick={onBack}
          className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Retour aux biens
        </button>

        {/* En-tête du bien */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 mb-8">
          <div className="relative h-96 sm:h-125">
            <img
              src={property.imageUrl}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-amber-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider shadow-md">
                {property.type}
              </span>
              <span className="bg-gray-900/80 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-medium capitalize">
                {property.transaction}
              </span>
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-6 py-3 rounded-xl shadow-lg">
              <span className="text-2xl sm:text-3xl font-bold text-amber-600">
                {property.price.toLocaleString()} FCFA
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
            <div className="flex items-center text-gray-600 mb-6">
              <MapPin className="w-5 h-5 mr-2 text-amber-600 shrink-0" />
              <span className="text-lg">{property.location}</span>
            </div>

            {/* Caractéristiques principales */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-100 mb-6">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                  <Bed className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Chambres</p>
                  <p className="text-lg font-bold text-gray-900">{property.bedrooms}</p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                  <Bath className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Salles de bain</p>
                  <p className="text-lg font-bold text-gray-900">{property.bathrooms}</p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                  <Square className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Surface</p>
                  <p className="text-lg font-bold text-gray-900">{property.surface} m²</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-3">Description du bien</h2>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                {property.description}
              </p>
            </div>

            {/* Équipements / Caractéristiques supplémentaires si disponibles */}
       
{property.equipment && property.equipment.length > 0 && (
  <div>
    <h2 className="text-xl font-bold text-gray-900 mb-4">Équipements et commodités</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
      {property.equipment.map((item: string, index: number) => (
        <div key={index} className="flex items-center gap-2 text-gray-700 bg-gray-50 p-3 rounded-xl">
          <CheckCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span className="font-medium">{item}</span>
        </div>
      ))}
    </div>
  </div>
)}
          </div>
        </div>
      </div>
    </div>
  );
};