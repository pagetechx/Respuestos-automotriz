import React from 'react';
import {
  Layers,
  Disc,
  Filter,
  Activity,
  Wrench,
  Zap,
  Settings,
  Droplet,
  Battery
} from 'lucide-react';
import { CategoryType } from '../types';

interface CategoryFilterBarProps {
  selectedCategory: CategoryType;
  onSelectCategory: (cat: CategoryType) => void;
  partCounts: Record<CategoryType, number>;
}

export const CATEGORIES: { id: CategoryType; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'all', label: 'Todos los Repuestos', icon: Layers },
  { id: 'brakes', label: 'Frenos y Pastillas', icon: Disc },
  { id: 'filters', label: 'Filtros y Mantenimiento', icon: Filter },
  { id: 'suspension', label: 'Suspensión y Dirección', icon: Activity },
  { id: 'engine', label: 'Motor y Distribución', icon: Wrench },
  { id: 'ignition', label: 'Encendido y Eléctrico', icon: Zap },
  { id: 'transmission', label: 'Embragues y Transmisión', icon: Settings },
  { id: 'fluids', label: 'Aceites y Lubricantes', icon: Droplet },
  { id: 'batteries', label: 'Baterías', icon: Battery },
];

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  partCounts,
}) => {
  return (
    <div className="bg-white border-b border-slate-200 sticky top-[65px] z-30 shadow-xs font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2.5 no-scrollbar scroll-smooth">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            const count = partCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-geist font-medium whitespace-nowrap transition-all border shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#2563EB]' : 'text-slate-500'}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] font-mono-code px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-slate-800 text-slate-200' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
