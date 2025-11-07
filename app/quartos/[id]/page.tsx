'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { rooms } from '@/data/rooms';
import { 
  Users, 
  Maximize, 
  Waves, 
  Armchair, 
  Bath, 
  Wifi, 
  Wind, 
  Tv, 
  Coffee, 
  ChevronLeft, 
  ChevronRight, 
  Check,
  ArrowLeft
} from 'lucide-react';

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const room = rooms.find((r) => r.id === params.id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!room) {
    notFound();
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: any } = {
      Wifi,
      Wind,
      Tv,
      Coffee,
      Waves,
      Armchair,
      Bath,
    };
    const Icon = icons[iconName] || Check;
    return <Icon className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link 
          href="/quartos" 
          className="inline-flex items-center text-ocean-600 hover:text-ocean-700 font-semibold mb-8 group"
        >
          <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Voltar para Quartos
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Galeria e Informações */}
          <div className="lg:col-span-2 space-y-8">
            {/* Galeria */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="relative h-96 md:h-[500px] bg-gray-900">
                <Image
                  src={room.images[currentImageIndex]}
                  alt={`${room.name} - Imagem ${currentImageIndex + 1}`}
                  fill
                  className="object-cover"
                />
                
                {/* Navegação */}
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
                >
                  <ChevronLeft className="h-6 w-6 text-gray-900" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all hover:scale-110"
                >
                  <ChevronRight className="h-6 w-6 text-gray-900" />
                </button>

                {/* Indicadores */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {room.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        index === currentImageIndex 
                          ? 'bg-white w-8' 
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Miniaturas */}
              <div className="grid grid-cols-3 gap-2 p-4">
                {room.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative h-24 rounded-lg overflow-hidden ${
                      index === currentImageIndex 
                        ? 'ring-4 ring-ocean-500' 
                        : 'opacity-60 hover:opacity-100'
                    } transition-all`}
                  >
                    <Image
                      src={image}
                      alt={`Miniatura ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Descrição */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre o Quarto</h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                {room.description}
              </p>

              {/* Características Rápidas */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Users className="h-6 w-6 text-ocean-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Capacidade</p>
                    <p className="font-semibold text-gray-900">
                      {room.capacity.adults + room.capacity.children} pessoas
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Maximize className="h-6 w-6 text-ocean-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Tamanho</p>
                    <p className="font-semibold text-gray-900">{room.size}m²</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <Waves className="h-6 w-6 text-ocean-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Vista</p>
                    <p className="font-semibold text-gray-900">{room.view}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                  <span className="text-2xl">{room.category === 'Presidencial' ? '👑' : '⭐'}</span>
                  <div>
                    <p className="text-sm text-gray-600">Categoria</p>
                    <p className="font-semibold text-gray-900">{room.category}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Destaques</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {room.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-ocean-50 rounded-lg">
                      {getIcon(feature.icon)}
                      <span className="text-sm font-medium text-gray-900">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Comodidades */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Comodidades</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {room.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <Check className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar de Reserva */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-1">A partir de</p>
                <p className="text-4xl font-bold text-ocean-600">
                  R$ {room.price}
                  <span className="text-lg text-gray-500 font-normal">/noite</span>
                </p>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-ocean-100 text-ocean-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                  {room.category}
                </span>
                {room.view === 'Mar' && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Waves className="h-3 w-3" />
                    Vista Mar
                  </span>
                )}
                {room.hasBalcony && (
                  <span className="bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Armchair className="h-3 w-3" />
                    Varanda
                  </span>
                )}
                {room.hasBathtub && (
                  <span className="bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Bath className="h-3 w-3" />
                    Banheira
                  </span>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Capacidade</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• {room.capacity.adults} adulto(s)</p>
                  <p>• {room.capacity.children} criança(s)</p>
                </div>
              </div>

              <Link
                href="/reservas"
                className="block w-full bg-gradient-to-r from-ocean-500 to-ocean-600 text-white text-center px-6 py-4 rounded-lg text-lg font-semibold hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-lg hover:shadow-xl"
              >
                Reservar Agora
              </Link>

              <p className="text-xs text-gray-500 text-center mt-4">
                Cancelamento gratuito até 48h antes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
