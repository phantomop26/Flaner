export interface Gallery {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  phone?: string;
  website?: string;
  email?: string;
  hours?: Record<string, string>;
  representedArtists?: string[];
  image?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Artist {
  id: string;
  name: string;
  bio?: string;
  image?: string;
  website?: string;
  representedGalleries?: string[];
  mediums?: string[];
  style?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Exhibition {
  id: string;
  title: string;
  description?: string;
  galleryId: string;
  startDate: string;
  endDate: string;
  image?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  artStyles: string[];
  budget?: {
    min: number;
    max: number;
  };
  neighborhoods?: string[];
  investmentObjective?: 'collecting' | 'investing' | 'both' | 'casual';
  riskTolerance?: 'low' | 'medium' | 'high';
  notificationsEnabled: boolean;
}

export interface MapFilter {
  galleryType?: string[];
  neighborhood?: string[];
  radius?: number;
  search?: string;
}
