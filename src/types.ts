/**
 * Decor7 Pune - Type Definitions
 */

export interface TrustMetric {
  id: string;
  value: string;
  label: string;
  iconName: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  avatar: string;
  rating: number;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ContactDetail {
  id: string;
  title: string;
  value: string;
  iconName: string;
}
