
export interface Service {
  id: string;
  name: string;
  category: string;
  duration: number; // in minutes
  price: number;
  description: string;
  image: string;
  isClinical?: boolean;
}

export interface Stylist {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  rating: number;
  image: string;
  bio: string;
}

export interface BrandPlan {
  id: string;
  name: string;
  price: number;
  billing: 'monthly' | 'yearly';
  features: string[];
  recommended?: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  stylistId: string;
  date: string;
  time: string;
  userName: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export enum BookingStatus {
  CONFIRMED = 'confirmed',
  PENDING = 'pending',
  CANCELLED = 'cancelled'
}
