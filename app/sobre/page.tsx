import Image from 'next/image';
import { Award, Heart, Users, Star, Leaf, Shield } from 'lucide-react';

export default function SobrePage() {
  const values = [
    {
      icon: Heart,
      title: 'Hospitalidade',
      description: 'Tratamos cada hóspede como parte de nossa família, oferecendo um atendimento caloroso e personalizado.',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Buscamos a perfeição em cada detalhe, dos quartos aos serviços, garantindo uma experiência inesquecível.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Leaf,
      title: 'Sustentabilidade',
      description: 'Comprometidos com o meio ambiente, adotamos práticas sustentáveis em toda nossa operação.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Seu bem-estar é nossa prioridade. Contamos com sistemas de segurança de última geração.',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  const team = [
    {
      name: 'Ricardo Santos',
      role: 'Diretor Geral',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    },
    {
      name: 'Maria Silva',
      role: 'Gerente de Hospedagem',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    },
    {
      name: 'João Oliveira',
      role: 'Chef Executivo',
      image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop',
    },
    {
      name: 'Ana Costa',
      role: 'Diretora de Spa',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&h=600&fit=crop"
          alt="Sobre o Hotel Paraíso"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-900/80 to-ocean-600/60"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Sobre Nós</h1>
          <p className="text-xl md:text-2xl text-ocean-100 max-w-2xl mx-auto">
            Uma história de paixão, luxo e hospitalidade à beira-mar
          </p>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nossa História
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  O Hotel Paraíso nasceu em 2005 de um sonho: criar um refúgio de luxo à beira-mar 
                  onde a elegância encontra a tranquilidade do oceano. Fundado pela família Santos, 
                  o hotel começou como uma pequena pousada boutique com apenas 12 quartos.
                </p>
                <p>
                  Ao longo dos anos, crescemos e evoluímos, mas sempre mantivemos nosso compromisso 
                  com a excelência e a hospitalidade calorosa que nos tornou referência na região. 
                  Hoje, somos um resort de luxo com mais de 50 acomodações, mantendo o charme e a 
                  atenção aos detalhes que sempre nos caracterizaram.
                </p>
                <p>
                  Cada membro de nossa equipe é treinado para proporcionar experiências memoráveis, 
                  e cada canto do hotel foi pensado para oferecer o máximo conforto e sofisticação. 
                  Estamos orgulhosos de sermos não apenas um hotel, mas um lar longe de casa para 
                  nossos hóspedes do mundo todo.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"
                alt="História do Hotel"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Conquistas */}
      <section className="py-20 bg-gradient-to-br from-ocean-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossos Prêmios
            </h2>
            <p className="text-xl text-gray-600">
              Reconhecimento internacional pela excelência
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">5 Estrelas</h3>
              <p className="text-gray-600">Certificação de Luxo 2024</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Melhor Resort</h3>
              <p className="text-gray-600">Prêmio Travel Awards 2023</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-green-400 to-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">Certificado Verde 2024</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-2xl transition-shadow">
              <div className="bg-gradient-to-br from-pink-400 to-rose-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Preferido dos Casais</h3>
              <p className="text-gray-600">Destino Romântico 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Os princípios que guiam cada decisão e ação em nosso hotel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center group">
                  <div className={`bg-gradient-to-br ${value.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossa Equipe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profissionais dedicados a tornar sua estadia perfeita
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-shadow">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-ocean-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-ocean-600 to-ocean-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="h-16 w-16 mx-auto mb-6 text-ocean-200" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Faça Parte da Nossa História
          </h2>
          <p className="text-xl mb-8 text-ocean-100">
            Venha viver momentos inesquecíveis no Hotel Paraíso
          </p>
          <a
            href="/reservas"
            className="inline-block bg-white text-ocean-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all shadow-2xl hover:scale-105"
          >
            Reserve Sua Estadia
          </a>
        </div>
      </section>
    </div>
  );
}
