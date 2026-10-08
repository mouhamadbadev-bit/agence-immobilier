import React from 'react';
import { ContactForm } from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-[#0B1B3D] text-white py-16 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-amber-400 font-semibold uppercase tracking-widest text-xs block mb-2">Accueil &gt; Contact</span>
          <h1 className="text-4xl font-bold">Contactez-nous</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <span className="text-amber-600 font-semibold tracking-widest uppercase text-xs block mb-2">NOS COORDONNÉES</span>
            <h2 className="text-3xl font-bold text-[#0B1B3D] mb-6">Restons en contact</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Notre équipe d’experts immobiliers est à votre disposition pour répondre à toutes vos questions et vous accompagner dans vos projets.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B1B3D]">Adresse</h4>
                  <p className="text-gray-500 text-sm">Route de l’Ouakam, 2ème étage, Almadies, Dakar - Sénégal</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B1B3D]">Téléphone</h4>
                  <p className="text-gray-500 text-sm">+221 77 123 45 67 / +221 33 123 45 68</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B1B3D]">Email</h4>
                  <p className="text-gray-500 text-sm">contact@immoprestige.sn</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B1B3D]">Horaires d’ouverture</h4>
                  <p className="text-gray-500 text-sm">Lundi - Vendredi : 9h - 19h<br />Samedi : 9h - 13h</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="rounded-2xl overflow-hidden h-80 bg-gray-200 border border-gray-200 shadow-inner flex items-center justify-center text-gray-500 font-medium">
          [Carte de localisation de l'agence - Intégration Google Maps]
        </div>
      </div>
    </div>
  );
};