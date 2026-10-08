import React from 'react';
import { Hero } from '../components/Hero';
import { SearchBar } from '../components/SearchBar';
import { PropertyGrid } from '../components/PropertyGrid';
import { Statistics } from '../components/Statistics';
import { Services } from '../components/Services';
import { PROPERTIES } from '../data/properties';

interface HomeProps {
  onSelectProperty: (id: string) => void;
  onViewAllProperties: () => void;
  onNavigateContact: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectProperty, onViewAllProperties, onNavigateContact }) => {
  const featured = PROPERTIES.filter(p => p.featured);

  return (
    <div>
      <Hero onExplore={onViewAllProperties} onContact={onNavigateContact} />
      <SearchBar onSearch={onViewAllProperties} />
      <div className="mt-8">
        <PropertyGrid properties={featured} onSelectProperty={onSelectProperty} onViewAll={onViewAllProperties} />
      </div>
      <Statistics />
      <Services />
    </div>
  );
};