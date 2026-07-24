import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BrandGrid } from './components/BrandGrid';
import { ExperienceSection } from './components/ExperienceSection';
import { CategoryFilterBar } from './components/CategoryFilterBar';
import { ProductCard } from './components/ProductCard';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationMapSection } from './components/LocationMapSection';
import { VehicleSelectorModal } from './components/VehicleSelectorModal';
import { PartDetailModal } from './components/PartDetailModal';
import { CompareDrawer } from './components/CompareDrawer';
import { AIDiagnosticModal } from './components/AIDiagnosticModal';
import { QuoteCartDrawer } from './components/QuoteCartDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

import { Part, Vehicle, CategoryType, CartItem } from './types';
import { INITIAL_PARTS, POPULAR_VEHICLES } from './data/partsData';
import { Filter, Wrench, RefreshCw, ShieldCheck, ShoppingBag } from 'lucide-react';

export default function App() {
  // Vehicle Garage State (Defaults to Toyota Hilux)
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(POPULAR_VEHICLES[0]);
  const [isGarageOpen, setIsGarageOpen] = useState(false);

  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);

  // Modals & Drawers State
  const [detailPart, setDetailPart] = useState<Part | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [comparedParts, setComparedParts] = useState<Part[]>([]);

  const [isAIDiagnosticOpen, setIsAIDiagnosticOpen] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { part: INITIAL_PARTS[0], quantity: 1 },
  ]);

  const [currency, setCurrency] = useState<string>('CLP');

  // Available brands for filter dropdown
  const brandsList = useMemo(() => {
    const set = new Set(INITIAL_PARTS.map((p) => p.brand));
    return Array.from(set);
  }, []);

  // Filter parts logic
  const filteredParts = useMemo(() => {
    return INITIAL_PARTS.filter((part) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery =
          part.name.toLowerCase().includes(q) ||
          part.sku.toLowerCase().includes(q) ||
          part.oemNumber.toLowerCase().includes(q) ||
          part.brand.toLowerCase().includes(q) ||
          part.description.toLowerCase().includes(q) ||
          part.crossReferences.some((r) => r.toLowerCase().includes(q));

        if (!matchesQuery) return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && part.category !== selectedCategory) {
        return false;
      }

      // Brand filter
      if (selectedBrand !== 'all') {
        const sb = selectedBrand.toLowerCase();
        const matchesBrand =
          part.brand.toLowerCase().includes(sb) ||
          part.compatibility.makes.some((m) => m.toLowerCase().includes(sb)) ||
          part.compatibility.models.some((m) => m.toLowerCase().includes(sb));

        if (!matchesBrand) return false;
      }

      // Stock filter
      if (onlyInStock && !part.inStock) {
        return false;
      }

      // Vehicle compatibility filter
      if (activeVehicle) {
        const { makes, models, chassisCodes } = part.compatibility;
        const makeMatch = makes.includes('Todos') || makes.includes(activeVehicle.make);
        const modelMatch = models.includes('Todos') || models.some((m) => activeVehicle.model.includes(m));
        const chassisMatch = chassisCodes.some(
          (c) => activeVehicle.chassisCode.includes(c) || c === 'Universal Multimarca'
        );

        if (!makeMatch || (!modelMatch && !chassisMatch)) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedBrand, onlyInStock, activeVehicle]);

  // Counts per category
  const partCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      all: 0,
      brakes: 0,
      filters: 0,
      suspension: 0,
      engine: 0,
      ignition: 0,
      transmission: 0,
      fluids: 0,
      batteries: 0,
    };

    INITIAL_PARTS.forEach((p) => {
      let fitsVehicle = true;
      if (activeVehicle) {
        const { makes, models, chassisCodes } = p.compatibility;
        const makeMatch = makes.includes('Todos') || makes.includes(activeVehicle.make);
        const modelMatch = models.includes('Todos') || models.some((m) => activeVehicle.model.includes(m));
        const chassisMatch = chassisCodes.some(
          (c) => activeVehicle.chassisCode.includes(c) || c === 'Universal Multimarca'
        );
        fitsVehicle = makeMatch && (modelMatch || chassisMatch);
      }

      if (fitsVehicle) {
        counts.all += 1;
        if (p.category in counts) {
          counts[p.category] += 1;
        }
      }
    });

    return counts;
  }, [activeVehicle]);

  // Compare Toggle logic
  const handleToggleCompare = (part: Part) => {
    setComparedParts((prev) => {
      const exists = prev.some((p) => p.id === part.id);
      if (exists) {
        return prev.filter((p) => p.id !== part.id);
      }
      if (prev.length >= 3) {
        alert('Puedes comparar un máximo de 3 piezas simultáneamente.');
        return prev;
      }
      return [...prev, part];
    });
  };

  // Cart / Quote Builder logic
  const handleAddToCart = (part: Part) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.part.id === part.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      }
      return [...prev, { part, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (partId: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.part.id !== partId));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.part.id === partId ? { ...item, quantity: qty } : item))
      );
    }
  };

  const handleRemoveFromCart = (partId: string) => {
    setCartItems((prev) => prev.filter((item) => item.part.id !== partId));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-inter flex flex-col justify-between selection:bg-[#2563EB] selection:text-white">
      {/* Header */}
      <Header
        activeVehicle={activeVehicle}
        onOpenGarage={() => setIsGarageOpen(true)}
        onOpenAIDiagnostic={() => setIsAIDiagnosticOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        compareCount={comparedParts.length}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* Hero Section */}
      <HeroBanner
        activeVehicle={activeVehicle}
        onOpenGarage={() => setIsGarageOpen(true)}
        onOpenAIDiagnostic={() => setIsAIDiagnosticOpen(true)}
        onSelectCategory={setSelectedCategory}
        activeCategory={selectedCategory}
      />

      {/* Marcas Grid */}
      <BrandGrid
        onSelectBrand={setSelectedBrand}
        selectedBrand={selectedBrand}
      />

      {/* Experiencia y Garantía en Cauquenes */}
      <ExperienceSection />

      {/* Mini Tienda Online - Catalog Section */}
      <section id="catalog-section" className="scroll-mt-20">
        <div className="bg-slate-900 text-white py-6 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="text-xs font-mono-code text-blue-400 font-bold uppercase tracking-wider">
                Mini Tienda Online • Stock Local Cauquenes
              </div>
              <h2 className="font-geist font-extrabold text-xl sm:text-2xl text-white">
                Catálogo de Repuestos Automotrices
              </h2>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsCartOpen(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-geist font-bold rounded-xl transition flex items-center space-x-2 cursor-pointer shadow-md"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Mi Lista ({cartItems.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Navigation Bar */}
        <CategoryFilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          partCounts={partCounts}
        />

        {/* Main Parts Catalog */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
          {/* Active Filters Control Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center space-x-1.5 text-xs font-geist font-bold text-slate-800">
                <Filter className="w-4 h-4 text-[#2563EB]" />
                <span>Filtro por Marca:</span>
              </div>

              {/* Brand Selector */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                aria-label="Filtrar por marca"
                className="bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-geist font-semibold rounded-xl px-3 py-2 border border-slate-300/80 cursor-pointer focus:outline-none"
              >
                <option value="all">Todas las Marcas (Toyota, Nissan, etc.)</option>
                {brandsList.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>

              {/* Stock Filter */}
              <label className="flex items-center space-x-2 text-xs font-geist text-slate-700 cursor-pointer bg-slate-100 hover:bg-slate-200/80 px-3 py-2 rounded-xl border border-slate-300/80">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>Solo Stock Inmediato en Antonio Varas</span>
              </label>

              {/* Reset Filters */}
              {(selectedBrand !== 'all' || onlyInStock || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedBrand('all');
                    setOnlyInStock(false);
                    setSearchQuery('');
                  }}
                  className="text-xs text-rose-600 hover:underline font-geist font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Limpiar Filtros</span>
                </button>
              )}
            </div>

            {/* Catalog Count */}
            <div className="text-xs font-mono-code text-slate-500">
              Mostrando <strong className="text-slate-900 font-bold">{filteredParts.length}</strong> de {INITIAL_PARTS.length} repuestos
            </div>
          </div>

          {/* Vehicle Filter Active Badge */}
          {activeVehicle && (
            <div className="p-3.5 bg-slate-900 text-white rounded-2xl border border-slate-800 flex items-center justify-between text-xs font-geist">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" />
                <span>
                  Filtrado para <strong>{activeVehicle.make} {activeVehicle.model}</strong> ({activeVehicle.year} | Motor {activeVehicle.engine})
                </span>
              </div>
              <button
                onClick={() => setActiveVehicle(null)}
                className="text-slate-400 hover:text-white underline text-[11px] font-mono-code cursor-pointer"
              >
                Quitar filtro
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredParts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
              <Wrench className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-geist font-bold text-slate-800 text-base">
                No encontramos repuestos con los criterios seleccionados
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Prueba borrando los filtros o buscando por nombre de marca (Toyota, Nissan, Chevrolet, Ford, etc.).
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBrand('all');
                  setSelectedCategory('all');
                  setActiveVehicle(null);
                  setOnlyInStock(false);
                }}
                className="px-4 py-2 bg-[#2563EB] text-white font-geist font-semibold text-xs rounded-xl hover:bg-blue-700 transition cursor-pointer"
              >
                Ver Todos los Repuestos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredParts.map((part) => {
                const isCompared = comparedParts.some((p) => p.id === part.id);
                const isInCart = cartItems.some((item) => item.part.id === part.id);

                return (
                  <ProductCard
                    key={part.id}
                    part={part}
                    activeVehicle={activeVehicle}
                    onOpenDetail={setDetailPart}
                    onToggleCompare={handleToggleCompare}
                    isCompared={isCompared}
                    onAddToCart={handleAddToCart}
                    isInCart={isInCart}
                    currency={currency}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Reseñas de Clientes en Cauquenes */}
      <ReviewsSection />

      {/* Ubicación Antonio Varas & Google Map */}
      <LocationMapSection />

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <VehicleSelectorModal
        isOpen={isGarageOpen}
        onClose={() => setIsGarageOpen(false)}
        activeVehicle={activeVehicle}
        onSelectVehicle={setActiveVehicle}
      />

      <PartDetailModal
        part={detailPart}
        onClose={() => setDetailPart(null)}
        activeVehicle={activeVehicle}
        onAddToCart={handleAddToCart}
        isInCart={detailPart ? cartItems.some((item) => item.part.id === detailPart.id) : false}
        onToggleCompare={handleToggleCompare}
        isCompared={detailPart ? comparedParts.some((p) => p.id === detailPart.id) : false}
        currency={currency}
      />

      <CompareDrawer
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        comparedParts={comparedParts}
        onRemovePart={(id) => setComparedParts((prev) => prev.filter((p) => p.id !== id))}
        onAddToCart={handleAddToCart}
        currency={currency}
      />

      <AIDiagnosticModal
        isOpen={isAIDiagnosticOpen}
        onClose={() => setIsAIDiagnosticOpen(false)}
        activeVehicle={activeVehicle}
        onFilterByOEM={(oem) => setSearchQuery(oem)}
      />

      <QuoteCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCartItems([])}
        activeVehicle={activeVehicle}
        currency={currency}
      />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
