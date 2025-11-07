import Link from 'next/link';
import Image from 'next/image';
import { Room } from '../types';
import { Users, Maximize, Waves, Armchair, Bath, Wifi } from 'lucide-react';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <Link href={`/quartos/${room.id}`}>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
        {/* Imagem */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="bg-ocean-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              {room.category}
            </span>
            {room.view === 'Mar' && (
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                <Waves className="h-3 w-3" />
                Vista Mar
              </span>
            )}
            {room.hasBalcony && (
              <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                <Armchair className="h-3 w-3" />
                Varanda
              </span>
            )}
            {room.hasBathtub && (
              <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1">
                <Bath className="h-3 w-3" />
                Banheira
              </span>
            )}
          </div>
          {/* Preço */}
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
            <p className="text-xs text-gray-600">A partir de</p>
            <p className="text-2xl font-bold text-ocean-600">
              R$ {room.price}
              <span className="text-sm text-gray-500 font-normal">/noite</span>
            </p>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-ocean-600 transition-colors">
            {room.name}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {room.shortDescription}
          </p>

          {/* Informações */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="flex items-center space-x-2 text-gray-700">
              <Users className="h-4 w-4 text-ocean-600" />
              <span className="text-sm">
                {room.capacity.adults + room.capacity.children}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Maximize className="h-4 w-4 text-ocean-600" />
              <span className="text-sm">{room.size}m²</span>
            </div>
            <div className="flex items-center space-x-2 text-gray-700">
              <Wifi className="h-4 w-4 text-ocean-600" />
              <span className="text-sm">Wi-Fi</span>
            </div>
          </div>

          {/* Botão */}
          <button className="w-full bg-gradient-to-r from-ocean-500 to-ocean-600 text-white py-3 rounded-lg font-semibold hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-md hover:shadow-lg">
            Ver Detalhes
          </button>
        </div>
      </div>
    </Link>
  );
}
