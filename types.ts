
export enum Screen {
  SPLASH = 'SPLASH',
  ROLE_SELECTION = 'ROLE_SELECTION',
  LOGIN = 'LOGIN',
  HOME = 'HOME',
  LISTING = 'LISTING',
  TRACKING = 'TRACKING',
  MESSAGES = 'MESSAGES',
  OWNER_DASHBOARD = 'OWNER_DASHBOARD',
  ABOUT_US = 'ABOUT_US'
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface PropertyCompartment {
  name: string;
  image: string;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  neighborhood: string;
  province: string;
  municipality: string;
  price: string;
  image: string;
  latitude: number;
  longitude: number;
  compartments: PropertyCompartment[];
  type: 'Apartamento' | 'Escritório' | 'Casa' | 'Loja' | 'Quarto';
  description: string;
  amenities: Amenity[];
  minDuration: number;
  agent: {
    name: string;
    avatar: string;
    rating: number;
    votes: number;
  };
}

export interface AppNotification {
  id: string;
  type: 'PAYMENT' | 'MESSAGE' | 'SYSTEM';
  title: string;
  description: string;
  time: string;
  read: boolean;
  propertyId?: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

export interface BusPosition {
  lat: number;
  lng: number;
  id: string;
  route: string;
}
