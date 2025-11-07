import Link from 'next/link';
import { Waves, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-ocean-900 to-ocean-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-white p-2 rounded-lg">
                <Waves className="h-6 w-6 text-ocean-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Hotel Paraíso</h3>
                <p className="text-xs text-ocean-200">Luxury Beach Resort</p>
              </div>
            </div>
            <p className="text-ocean-100 text-sm leading-relaxed">
              Experimente o luxo à beira-mar em nosso resort boutique. 
              Um refúgio paradisíaco onde elegância e conforto se encontram.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="bg-ocean-700 hover:bg-ocean-600 p-2 rounded-lg transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-ocean-700 hover:bg-ocean-600 p-2 rounded-lg transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-ocean-700 hover:bg-ocean-600 p-2 rounded-lg transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-ocean-100 hover:text-white transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/quartos" className="text-ocean-100 hover:text-white transition-colors">
                  Quartos
                </Link>
              </li>
              <li>
                <Link href="/comodidades" className="text-ocean-100 hover:text-white transition-colors">
                  Comodidades
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-ocean-100 hover:text-white transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/reservas" className="text-ocean-100 hover:text-white transition-colors">
                  Reservas
                </Link>
              </li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-ocean-100">
              <li>Restaurante Gourmet</li>
              <li>Spa & Wellness</li>
              <li>Piscina Infinity</li>
              <li>Beach Club</li>
              <li>Sala de Fitness</li>
              <li>Serviço de Quarto 24h</li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-ocean-300 flex-shrink-0 mt-0.5" />
                <span className="text-ocean-100 text-sm">
                  Av. Beira Mar, 1500<br />
                  Praia do Paraíso - Brasil
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-ocean-300 flex-shrink-0" />
                <span className="text-ocean-100 text-sm">+55 (11) 99999-9999</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-ocean-300 flex-shrink-0" />
                <span className="text-ocean-100 text-sm">contato@hotelparaiso.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-ocean-700 mt-8 pt-8 text-center text-ocean-200 text-sm">
          <p>&copy; {new Date().getFullYear()} Hotel Paraíso. Todos os direitos reservados.</p>
          <p className="mt-2">Desenvolvido com ❤️ para sua melhor experiência</p>
        </div>
      </div>
    </footer>
  );
}
