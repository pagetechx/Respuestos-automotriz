import brakePadsImg from '../assets/images/brake_pads_photo_1784905468980.jpg';
import clutchKitImg from '../assets/images/clutch_kit_photo_1784905481048.jpg';
import motorOilImg from '../assets/images/motor_oil_photo_1784905493185.jpg';

// Fallback image assets for auto spare parts when external network is limited

export const getCategoryFallbackImage = (category?: string): string => {
  switch (category) {
    case 'brakes':
      return brakePadsImg;
    case 'filters':
      return 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80';
    case 'transmission':
      return clutchKitImg;
    case 'engine':
      return 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80';
    case 'fluids':
      return motorOilImg;
    case 'batteries':
      return 'https://images.unsplash.com/photo-1611821064430-0d40291d0f0d?auto=format&fit=crop&w=800&q=80';
    default:
      return brakePadsImg;
  }
};

// SVG Data URL generator for absolute guaranteed render with zero network calls
export const getPartSvgFallback = (partName: string, brandName: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="100%" height="100%" fill="#0f172a"/>
    <rect x="20" y="20" width="360" height="260" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
    <circle cx="200" cy="120" r="45" fill="#2563eb" opacity="0.2"/>
    <path d="M175 120 C175 90, 225 90, 225 120 C225 150, 175 150, 175 120 Z" fill="none" stroke="#3b82f6" stroke-width="4"/>
    <circle cx="200" cy="120" r="15" fill="#10b981"/>
    <text x="200" y="200" fill="#f8fafc" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">${partName.substring(0, 32)}</text>
    <text x="200" y="222" fill="#94a3b8" font-family="sans-serif" font-size="11" text-anchor="middle">${brandName} - Repuesto Cauquenes</text>
    <rect x="130" y="238" width="140" height="22" rx="11" fill="#059669"/>
    <text x="200" y="253" fill="#ffffff" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Stock Antonio Varas</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};
