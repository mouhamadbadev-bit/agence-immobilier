import React from 'react';
import { SERVICES } from '../data/properties';
import { Home, Key, Briefcase, TrendingUp, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Home,
  Key,
  Briefcase,
  TrendingUp,
};

export const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold tracking-widest uppercase text-xs block mb-2">
            NOS SERVICES
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1B3D]">
            Un accompagnement sur mesure
          </h2>
          <p className="text-gray-500 mt-3 text-sm">
            Nous vous offrons des services immobiliers professionnels et adaptés à vos besoins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.icon] || Home;
            return (
              <div 
                key={service.id}
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#0B1B3D] group-hover:text-amber-400 transition">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1B3D] mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
                </div>
                <div className="flex items-center text-amber-600 font-semibold text-sm group-hover:translate-x-1 transition cursor-pointer">
                  <span>En savoir plus</span>
                  <ArrowRight className="h-4 w-4 ml-2" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};