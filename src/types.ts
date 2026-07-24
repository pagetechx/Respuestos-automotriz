export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  trim: string;
  engine: string;
  vin?: string;
  chassisCode: string;
}

export type CategoryType =
  | 'all'
  | 'brakes'
  | 'filters'
  | 'suspension'
  | 'engine'
  | 'ignition'
  | 'transmission'
  | 'fluids'
  | 'batteries';

export interface TechnicalSpec {
  label: string;
  value: string;
  unit?: string;
  highlight?: boolean;
}

export interface Part {
  id: string;
  sku: string;
  oemNumber: string;
  crossReferences: string[];
  name: string;
  brand: string;
  category: CategoryType;
  categoryLabel: string;
  priceCLP: number;
  priceUSD: number;
  inStock: boolean;
  stockCount: number;
  image: string;
  galleryImages: string[];
  description: string;
  specs: TechnicalSpec[];
  compatibility: {
    makes: string[];
    models: string[];
    years: number[];
    chassisCodes: string[];
    exactMatchVINs?: string[];
  };
  weightKg: number;
  material: string;
  thermalRating?: string;
  torqueSpec?: string;
  installationHours: number;
  difficultyRating: 'Fácil' | 'Intermedio' | 'Avanzado / Profesional';
  warrantyMonths: number;
  isPerformanceUpgrade?: boolean;
  featured?: boolean;
}

export interface CartItem {
  part: Part;
  quantity: number;
  notes?: string;
}

export interface AIDiagnosisResult {
  diagnosis: string;
  recommendedPartTypes: string[];
  technicalNote: string;
  urgency: 'Alta' | 'Media' | 'Mantenimiento Preventivo';
  suggestedOEMNumbers: string[];
}

export interface Review {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  date: string;
  comment: string;
  location: string;
  verifiedPurchase: boolean;
}

