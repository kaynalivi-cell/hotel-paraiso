'use client';

import { useState, useMemo } from 'react';
import { rooms } from '@/data/rooms';
import RoomCard from '@/components/RoomCard';
import { SlidersHorizontal, X } from 'lucide-react';

export default function QuartosPage() {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: 0,
    maxPrice: 3000,
    minCapacity: 0,
    view: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      if (filters.category && room.category !== filters.category) return false;
      if (room.price < filters.minPrice || room.price > filters.maxPrice) return false;
      if (filters.minCapacity && (room.capacity.adults + room.capacity.children) < filters.minCapacity) return false;
      if (filters.view && room.view !== filters.view) return false;
      return true;
    });
  }, [filters]);

  const resetFilters = () => {
    setFilters({
      category: '',
      minPrice: 0,
      maxPrice: 3000,
      minCapacity: 0,
      view: '',
    });
  };

  const activeFiltersCount = Object.values(filters).filter(v => v !== '' && v !== 0 && v !== 3000).length;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nossos Quartos
          </h1>
          <p className="text-xl text-gray-600">
            Encontre o quarto perfeito para sua estadia
          </p>
        </div>

        {/* Filtros Mobile Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full bg-white border-2 border-ocean-600 text-ocean-600 px-6 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-ocean-50 transition-colors"
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span>Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filtros */}
          <aside className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:w-80 flex-shrink-0`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                  <SlidersHorizontal className="h-6 w-6 text-ocean-600" />
                  <span>Filtros</span>
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-sm text-ocean-600 hover:text-ocean-700 font-semibold flex items-center space-x-1"
                  >
                    <X className="h-4 w-4" />
                    <span>Limpar</span>
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Categoria */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Categoria
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  >
                    <option value="">Todas</option>
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Premium">Premium</option>
                    <option value="Suite">Suite</option>
                    <option value="Presidencial">Presidencial</option>
                  </select>
                </div>

                {/* Faixa de Preço */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Preço por Noite
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>R$ {filters.minPrice}</span>
                      <span>R$ {filters.maxPrice}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="3000"
                      step="50"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-ocean-600"
                    />
                  </div>
                </div>

                {/* Capacidade */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Capacidade Mínima
                  </label>
                  <select
                    value={filters.minCapacity}
                    onChange={(e) => setFilters({ ...filters, minCapacity: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  >
                    <option value="0">Qualquer</option>
                    <option value="2">2+ pessoas</option>
                    <option value="3">3+ pessoas</option>
                    <option value="4">4+ pessoas</option>
                    <option value="5">5+ pessoas</option>
                  </select>
                </div>

                {/* Vista */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Tipo de Vista
                  </label>
                  <select
                    value={filters.view}
                    onChange={(e) => setFilters({ ...filters, view: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
                  >
                    <option value="">Todas</option>
                    <option value="Mar">Vista Mar</option>
                    <option value="Jardim">Vista Jardim</option>
                    <option value="Piscina">Vista Piscina</option>
                    <option value="Cidade">Vista Cidade</option>
                  </select>
                </div>
              </div>
            </div>
          </aside>

          {/* Lista de Quartos */}
          <div className="flex-1">
            <div className="mb-6">
              <p className="text-gray-600">
                <span className="font-semibold text-gray-900">{filteredRooms.length}</span> 
                {filteredRooms.length === 1 ? ' quarto encontrado' : ' quartos encontrados'}
              </p>
            </div>

            {filteredRooms.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
                <div className="text-gray-400 mb-4">
                  <SlidersHorizontal className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Nenhum quarto encontrado
                </h3>
                <p className="text-gray-600 mb-6">
                  Tente ajustar os filtros para ver mais resultados
                </p>
                <button
                  onClick={resetFilters}
                  className="bg-gradient-to-r from-ocean-500 to-ocean-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-md"
                >
                  Limpar Filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
