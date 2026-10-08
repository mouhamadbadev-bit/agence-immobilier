export interface Property {
  id: string;
  title: string;
  type: 'Villa' | 'Appartement' | 'Maison' | 'Résidence' | 'Terrain' | 'Studio';
  transaction: 'À VENDRE' | 'À LOUER' | 'NEUF';
  location: string;
  price: number;
  priceUnit?: string; // ex: "/ mois"
  bedrooms: number;
  bathrooms: number;
  surface: number; // en m²
  imageUrl: string;
  gallery: string[];
  description: string;
  equipment: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}