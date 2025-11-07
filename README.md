# 🏨 Hotel Paraíso - Luxury Beach Resort

Um site completo e funcional de hotel/resort de luxo à beira-mar, desenvolvido com Next.js 14, TypeScript e Tailwind CSS.

![Hotel Paraíso](https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&h=400&fit=crop)

## ✨ Características

- **Framework:** Next.js 14 com App Router
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS
- **Ícones:** Lucide React
- **Imagens:** Next/Image com otimização automática
- **Totalmente Responsivo:** Design mobile-first

## 🎯 Funcionalidades

### Páginas Implementadas

1. **Home** - Hero section impactante, quartos em destaque, sobre o hotel
2. **Quartos** - Listagem completa com filtros funcionais (categoria, preço, capacidade, vista)
3. **Detalhes do Quarto** - Galeria de imagens, comodidades, características, preço
4. **Sobre** - História do hotel, valores, equipe, prêmios
5. **Reservas** - Formulário completo de reserva com validação
6. **Comodidades** - Piscina, spa, restaurante, academia, etc

### Funcionalidades Principais

- ✅ 8 quartos diferentes com categorias variadas
- ✅ Sistema de filtros funcionais
- ✅ Galeria de imagens interativa
- ✅ Badges visuais (Vista Mar, Varanda, Banheira)
- ✅ Formulário de reserva completo
- ✅ Design elegante e luxuoso
- ✅ Animações suaves
- ✅ Menu responsivo com mobile

## 🚀 Como Executar

### Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:3000`

### Build para Produção

```bash
# Criar build de produção
npm run build

# Iniciar servidor de produção
npm start
```

## 📁 Estrutura do Projeto

```
hotel-paraiso/
├── app/
│   ├── page.tsx                    # Página inicial
│   ├── layout.tsx                  # Layout principal
│   ├── globals.css                 # Estilos globais
│   ├── quartos/
│   │   ├── page.tsx               # Listagem de quartos
│   │   └── [id]/page.tsx          # Detalhes do quarto
│   ├── sobre/page.tsx              # Página sobre
│   ├── reservas/page.tsx           # Página de reservas
│   └── comodidades/page.tsx        # Página de comodidades
├── components/
│   ├── Navbar.tsx                  # Navegação responsiva
│   ├── Footer.tsx                  # Rodapé completo
│   └── RoomCard.tsx               # Card de quarto
├── data/
│   └── rooms.ts                    # Dados dos quartos
├── types.ts                        # Tipos TypeScript
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 🏨 Quartos Disponíveis

O site inclui 8 quartos diferentes:

1. **Quarto Standard Vista Jardim** - R$ 450/noite
2. **Quarto Deluxe Vista Mar** - R$ 680/noite
3. **Quarto Premium com Banheira** - R$ 890/noite
4. **Suite Junior Vista Piscina** - R$ 1.150/noite
5. **Suite Master Vista Mar Panorâmica** - R$ 1.580/noite
6. **Quarto Standard Superior** - R$ 520/noite
7. **Quarto Deluxe Premium com Varanda** - R$ 780/noite
8. **Suite Presidencial Ocean Front** - R$ 2.500/noite

## 🎨 Paleta de Cores

- **Ocean:** Tons de azul para representar o oceano
- **Sand:** Tons de bege/dourado para representar a areia
- **Design:** Elegante, luxuoso e clean

## 🔧 Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones
- **Next/Image** - Otimização de imagens

## 📱 Responsividade

O site é totalmente responsivo e funciona perfeitamente em:
- 📱 Smartphones
- 📱 Tablets
- 💻 Notebooks
- 🖥️ Desktops

## 🎯 Filtros de Quartos

Os quartos podem ser filtrados por:
- Categoria (Standard, Deluxe, Premium, Suite, Presidencial)
- Faixa de preço
- Capacidade mínima de pessoas
- Tipo de vista (Mar, Jardim, Piscina, Cidade)

## 💡 Destaques

- **Navegação Intuitiva:** Menu responsivo com transições suaves
- **Filtros Funcionais:** Sistema completo de filtros para encontrar o quarto ideal
- **Galeria Interativa:** Navegação por imagens com miniaturas
- **Formulário de Reserva:** Validação completa e feedback visual
- **Performance:** Otimização de imagens e código
- **SEO Friendly:** Meta tags e estrutura semântica

## 📝 Notas Importantes

- Todas as imagens são carregadas do Unsplash para demonstração
- O formulário de reserva simula o envio (não envia e-mails reais)
- Os preços são fictícios e apenas para demonstração
- Todos os dados dos quartos estão em `data/rooms.ts` e podem ser facilmente modificados

## 🌟 Próximos Passos (Sugestões)

Para transformar este projeto em um sistema real, você pode adicionar:

- Backend com banco de dados
- Sistema de autenticação
- Integração com gateway de pagamento
- Sistema de reservas real
- Painel administrativo
- Sistema de avaliações
- Blog
- Multi-idioma
- Integração com APIs de terceiros

## 📄 Licença

Este projeto é livre para uso pessoal e comercial.

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ usando Next.js 14, TypeScript e Tailwind CSS

---

**Hotel Paraíso** - Onde o luxo encontra o mar em perfeita harmonia 🌊
