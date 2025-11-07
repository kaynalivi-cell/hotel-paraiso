import Image from 'next/image';
import { 
  Waves, 
  UtensilsCrossed, 
  Dumbbell, 
  Wine, 
  Wifi, 
  Car, 
  Briefcase, 
  Baby,
  Clock,
  Shield,
  Sparkles,
  User
} from 'lucide-react';

export default function ComodidadesPage() {
  const amenities = [
    {
      icon: Waves,
      title: 'Piscina Infinity',
      description: 'Piscina de borda infinita com vista espetacular para o oceano, área aquecida e bar molhado.',
      image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800&h=600&fit=crop',
      color: 'from-blue-500 to-cyan-500',
      features: ['Borda infinita', 'Aquecida', 'Bar molhado', 'Vista panorâmica'],
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurante Gourmet',
      description: 'Gastronomia internacional de alto nível com chef premiado e carta de vinhos exclusiva.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
      color: 'from-orange-500 to-red-500',
      features: ['Chef premiado', 'Carta de vinhos', 'Café da manhã', 'Jantar à la carte'],
    },
    {
      icon: Wine,
      title: 'Spa & Wellness',
      description: 'Centro de bem-estar completo com massagens, tratamentos faciais e corporais, sauna e jacuzzi.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop',
      color: 'from-pink-500 to-purple-500',
      features: ['Massagens', 'Tratamentos', 'Sauna', 'Jacuzzi'],
    },
    {
      icon: Dumbbell,
      title: 'Academia Premium',
      description: 'Equipamentos de última geração, personal trainer disponível e aulas de yoga e pilates.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
      color: 'from-emerald-500 to-green-500',
      features: ['Equipamentos modernos', 'Personal trainer', 'Yoga', 'Pilates'],
    },
    {
      icon: Briefcase,
      title: 'Centro de Negócios',
      description: 'Salas de reunião equipadas, business center 24h e serviços de secretariado.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      color: 'from-gray-600 to-gray-800',
      features: ['Salas de reunião', 'Wi-Fi premium', 'Impressoras', 'Secretariado'],
    },
    {
      icon: Baby,
      title: 'Kids Club',
      description: 'Espaço infantil com monitores, brinquedos, jogos e atividades recreativas.',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop',
      color: 'from-yellow-400 to-orange-400',
      features: ['Monitores', 'Brinquedos', 'Jogos', 'Atividades'],
    },
  ];

  const services = [
    {
      icon: Clock,
      title: 'Recepção 24h',
      description: 'Atendimento disponível a qualquer hora do dia',
    },
    {
      icon: Car,
      title: 'Estacionamento',
      description: 'Valet parking e estacionamento coberto',
    },
    {
      icon: Wifi,
      title: 'Wi-Fi Grátis',
      description: 'Internet de alta velocidade em todo o hotel',
    },
    {
      icon: Shield,
      title: 'Segurança 24h',
      description: 'Sistema de vigilância e segurança',
    },
    {
      icon: User,
      title: 'Concierge',
      description: 'Assistência para passeios e reservas',
    },
    {
      icon: Sparkles,
      title: 'Serviço de Quarto',
      description: 'Disponível 24 horas por dia',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=600&fit=crop"
          alt="Comodidades do Hotel"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/80 to-ocean-600/60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Comodidades</h1>
          <p className="text-xl md:text-2xl text-ocean-100 max-w-2xl mx-auto">
            Tudo o que você precisa para uma experiência inesquecível
          </p>
        </div>
      </section>

      {/* Principais Comodidades */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Principais Comodidades
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Instalações de primeira classe para seu conforto e lazer
            </p>
          </div>

          <div className="space-y-16">
            {amenities.map((amenity, index) => {
              const Icon = amenity.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                    !isEven ? 'lg:grid-flow-dense' : ''
                  }`}
                >
                  <div className={!isEven ? 'lg:col-start-2' : ''}>
                    <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group">
                      <Image
                        src={amenity.image}
                        alt={amenity.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  <div className={!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${amenity.color} rounded-2xl mb-6 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">
                      {amenity.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                      {amenity.description}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {amenity.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-gray-700">
                          <div className="w-2 h-2 bg-ocean-500 rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Serviços Adicionais */}
      <section className="py-20 bg-gradient-to-br from-ocean-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Serviços Inclusos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comodidades complementares para sua conveniência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow group"
                >
                  <div className="bg-gradient-to-br from-ocean-100 to-ocean-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-ocean-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Horários */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Horários de Funcionamento
            </h2>
          </div>

          <div className="bg-gradient-to-br from-ocean-50 to-blue-50 rounded-2xl p-8 space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Restaurante - Café da Manhã</span>
              <span className="text-gray-600">06:30 - 10:30</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Restaurante - Almoço</span>
              <span className="text-gray-600">12:00 - 15:00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Restaurante - Jantar</span>
              <span className="text-gray-600">18:00 - 23:00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Piscina</span>
              <span className="text-gray-600">07:00 - 22:00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Academia</span>
              <span className="text-gray-600">24 horas</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-ocean-200">
              <span className="font-semibold text-gray-900">Spa</span>
              <span className="text-gray-600">09:00 - 21:00</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="font-semibold text-gray-900">Recepção</span>
              <span className="text-gray-600">24 horas</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-ocean-600 to-ocean-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-16 w-16 mx-auto mb-6 text-ocean-200" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto Para Experimentar?
          </h2>
          <p className="text-xl mb-8 text-ocean-100">
            Reserve agora e aproveite todas as nossas comodidades exclusivas
          </p>
          <a
            href="/reservas"
            className="inline-block bg-white text-ocean-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105"
          >
            Fazer Reserva
          </a>
        </div>
      </section>
    </div>
  );
}
