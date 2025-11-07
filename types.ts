export interface Room {
  id: string;
  name: string;
  category: 'Standard' | 'Deluxe' | 'Premium' | 'Suite' | 'Presidencial';
  price: number;
  image: string;
  images: string[];
  description: string;
  shortDescription: string;
  capacity: {
    adults: number;
    children: number;
  };
  size: number;
  amenities: string[];
  features: {
    icon: string;
    label: string;
  }[];
  view: 'Mar' | 'Jardim' | 'Piscina' | 'Cidade';
  hasBalcony: boolean;
  hasBathtub: boolean;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  minCapacity?: number;
  view?: string;
}
