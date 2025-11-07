import Image from 'next/image';
import Link from 'next/link';
import { rooms } from '@/data/rooms';
import RoomCard from '@/components/RoomCard';
import { Sparkles, Award, Heart, Users, Waves, UtensilsCrossed, Dumbbell, Wine } from 'lucide-react';

export default function Home() {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1920&h=1080&fit=crop"
          alt="Hotel Paraíso"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Bem-vindo ao
            <span className="block bg-gradient-to-r from-ocean-300 to-sand-300 bg-clip-text text-transparent mt-2">
              Hotel Paraíso
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light">
            Onde o luxo encontra o mar em perfeita harmonia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quartos"
              className="bg-gradient-to-r from-ocean-500 to-ocean-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-2xl hover:shadow-ocean-500/50 hover:scale-105"
            >
              Explorar Quartos
            </Link>
            <Link
              href="/reservas"
              className="bg-white text-ocean-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105"
            >
              Fazer Reserva
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por Que Escolher o Hotel Paraíso?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Uma experiência única que combina luxo, conforto e belezas naturais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-ocean-100 to-ocean-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-shadow">
                <Sparkles className="h-10 w-10 text-ocean-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Luxo Premium</h3>
              <p className="text-gray-600">
                Quartos e suítes elegantemente decorados com as melhores comodidades
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-sand-100 to-sand-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-shadow">
                <Award className="h-10 w-10 text-sand-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Premiado</h3>
              <p className="text-gray-600">
                Reconhecido internacionalmente pela excelência em hospitalidade
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-emerald-100 to-emerald-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-shadow">
                <Heart className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Atendimento</h3>
              <p className="text-gray-600">
                Equipe dedicada disponível 24 horas para tornar sua estadia perfeita
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform">
              <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-shadow">
                <Users className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Família</h3>
              <p className="text-gray-600">
                Ambiente perfeito para casais, famílias e viajantes de negócios
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Quartos em Destaque
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Conheça alguns de nossos quartos mais exclusivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/quartos"
              className="inline-block bg-gradient-to-r from-ocean-500 to-ocean-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-ocean-600 hover:to-ocean-700 transition-all shadow-lg hover:shadow-xl"
            >
              Ver Todos os Quartos
            </Link>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comodidades Exclusivas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tudo o que você precisa para uma estadia inesquecível
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl hover:shadow-xl transition-shadow">
              <Waves className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Piscina Infinity</h3>
              <p className="text-gray-600">Vista panorâmica do oceano</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl hover:shadow-xl transition-shadow">
              <UtensilsCrossed className="h-12 w-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Restaurante</h3>
              <p className="text-gray-600">Gastronomia internacional</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl hover:shadow-xl transition-shadow">
              <Dumbbell className="h-12 w-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Academia</h3>
              <p className="text-gray-600">Equipamentos de última geração</p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl hover:shadow-xl transition-shadow">
              <Wine className="h-12 w-12 text-pink-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Spa Premium</h3>
              <p className="text-gray-600">Massagens e tratamentos</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/comodidades"
              className="inline-block text-ocean-600 font-semibold text-lg hover:text-ocean-700 transition-colors"
            >
              Ver Todas as Comodidades →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-600 to-ocean-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1920&h=600&fit=crop"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Reserve Sua Estadia dos Sonhos
          </h2>
          <p className="text-xl mb-8 text-ocean-100">
            Aproveite nossas tarifas especiais e garanta os melhores quartos
          </p>
          <Link
            href="/reservas"
            className="inline-block bg-white text-ocean-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105"
          >
            Fazer Reserva Agora
          </Link>
        </div>
      </section>
    </div>
  );
}
