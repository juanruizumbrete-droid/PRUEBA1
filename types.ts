import { LucideIcon } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  specs: string; // e.g., "3 Hab | 2 Baños | 120m²"
  imageUrl: string;
  type: 'Venta' | 'Alquiler';
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g., "Propietario en Mairena"
  text: string;
  rating: number;
}

export interface NavItem {
  label: string;
  href: string;
}