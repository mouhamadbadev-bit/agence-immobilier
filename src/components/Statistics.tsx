import React from 'react';
import { Award, Building, Smile, Trophy } from 'lucide-react';

export const Statistics: React.FC = () => {
  const stats = [
    { icon: Building, value: '10+', label: 'Années d’expérience' },
    { icon: Trophy, value: '500+', label: 'Biens vendus' },
    { icon: Smile, value: '1000+', label: 'Clients satisfaits' },
    { icon: Award, value: '5', label: 'Prix remportés' },
  ];

  return (
    <section className="bg-[#0B1B3D] text-white py-12 border-t border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center p-4">
                <Icon className="h-8 w-8 text-amber-400 mb-3" />
                <span className="text-3xl lg:text-4xl font-extrabold mb-1">{stat.value}</span>
                <span className="text-gray-300 text-sm">{stat.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};