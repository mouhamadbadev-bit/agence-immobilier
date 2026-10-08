import React, { useState } from 'react';

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-xl font-bold text-[#0B1B3D] mb-6">Envoyez-nous un message</h3>
      {submitted ? (
        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm font-medium">
          Votre message a bien été envoyé. Nous vous recontacterons très rapidement.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Votre nom</label>
            <input type="text" required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" placeholder="Jean Dupont" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Votre email</label>
            <input type="email" required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" placeholder="jean@example.com" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Téléphone</label>
            <input type="tel" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" placeholder="+221 77 123 45 67" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Message</label>
            <textarea rows={4} required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500" placeholder="Bonjour, je souhaite avoir plus d'informations..."></textarea>
          </div>
          <button type="submit" className="w-full bg-[#0B1B3D] hover:bg-[#112a5c] text-white font-semibold py-3 rounded-xl transition shadow">
            Envoyer le message
          </button>
        </form>
      )}
    </div>
  );
};