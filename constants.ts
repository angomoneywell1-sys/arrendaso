
import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Quarto e Sala Mobiliado',
    location: 'Luanda, Vila Alice',
    neighborhood: 'Vila Alice',
    province: 'Luanda',
    municipality: 'Rangel',
    latitude: -8.8285,
    longitude: 13.2430,
    price: '35.000',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Quarto Principal', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800' },
      { name: 'Sala de Estar', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800' },
      { name: 'Cozinha', image: 'https://images.unsplash.com/photo-1556911223-e1520413ad02?auto=format&fit=crop&q=80&w=800' },
      { name: 'Casa de Banho', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Quarto',
    minDuration: 6,
    description: 'Quarto e sala independente na Vila Alice com mobília moderna. Água e luz incluídos no preço. Ideal para jovens profissionais que procuram centralidade e conforto.',
    amenities: [{ icon: 'Zap', label: 'Energia 24h' }, { icon: 'Droplets', label: 'Água' }, { icon: 'Shield', label: 'Segurança' }],
    agent: { name: 'Pedro Kiala', avatar: 'https://i.pravatar.cc/150?u=3', rating: 4.5, votes: 42 }
  },
  {
    id: '2',
    title: 'Quarto T1 no Benfica',
    location: 'Luanda, Benfica',
    neighborhood: 'Benfica',
    province: 'Luanda',
    municipality: 'Belas',
    latitude: -8.9351,
    longitude: 13.1788,
    price: '25.000',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Suíte', image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800' },
      { name: 'Varanda', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
      { name: 'Entrada', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Quarto',
    minDuration: 6,
    description: 'Quarto espaçoso em zona calma do Benfica. Próximo à paragem principal. Ambiente familiar e seguro.',
    amenities: [{ icon: 'Shield', label: 'Seguro' }, { icon: 'Wifi', label: 'Internet' }],
    agent: { name: 'Sandra Lemos', avatar: 'https://i.pravatar.cc/150?u=6', rating: 4.3, votes: 31 }
  },
  {
    id: '3',
    title: 'Casa T3 no Gamek',
    location: 'Luanda, Gamek',
    neighborhood: 'Gamek',
    province: 'Luanda',
    municipality: 'Maianga',
    latitude: -8.8654,
    longitude: 13.2155,
    price: '90.000',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Fachada', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800' },
      { name: 'Sala de Jantar', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
      { name: 'Cozinha', image: 'https://images.unsplash.com/photo-1556911223-e1520413ad02?auto=format&fit=crop&q=80&w=800' },
      { name: 'Quintal', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Casa',
    minDuration: 6,
    description: 'Moradia familiar espaçosa com quintal para 2 carros. Quartos amplos e excelente ventilação natural.',
    amenities: [{ icon: 'Car', label: 'Quintal' }, { icon: 'Home', label: 'T3' }],
    agent: { name: 'Maria Bento', avatar: 'https://i.pravatar.cc/150?u=2', rating: 4.8, votes: 94 }
  },
  {
    id: '4',
    title: 'Apartamento T2 Kinaxixi',
    location: 'Luanda, Kinaxixi',
    neighborhood: 'Kinaxixi',
    province: 'Luanda',
    municipality: 'Ingombota',
    latitude: -8.8147,
    longitude: 13.2306,
    price: '120.000',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Sala', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800' },
      { name: 'Quarto 1', image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800' },
      { name: 'Varanda', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800' },
      { name: 'Cozinha', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Apartamento',
    minDuration: 6,
    description: 'Excelente T2 no centro da cidade. Próximo a bancos, supermercados e serviços públicos. Vista deslumbrante para a baía de Luanda.',
    amenities: [{ icon: 'Wind', label: 'AC' }, { icon: 'Zap', label: 'Gerador' }],
    agent: { name: 'Joaquim Santos', avatar: 'https://i.pravatar.cc/150?u=1', rating: 4.9, votes: 156 }
  },
  {
    id: '5',
    title: 'Escritório Executivo',
    location: 'Luanda, Talatona',
    neighborhood: 'Talatona',
    province: 'Luanda',
    municipality: 'Belas',
    latitude: -8.9171,
    longitude: 13.1936,
    price: '150.000',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Open Space', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800' },
      { name: 'Sala de Reuniões', image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800' },
      { name: 'Copa', image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Escritório',
    minDuration: 12,
    description: 'Espaço profissional pronto a trabalhar no coração empresarial de Talatona. Internet de alta velocidade incluída.',
    amenities: [{ icon: 'Wifi', label: 'Internet Fibra' }, { icon: 'User', label: 'Portaria' }],
    agent: { name: 'Carlos Manuel', avatar: 'https://i.pravatar.cc/150?u=5', rating: 5.0, votes: 12 }
  },
  {
    id: '6',
    title: 'Loja Comercial Lobito',
    location: 'Benguela, Lobito',
    neighborhood: 'Centro',
    province: 'Benguela',
    municipality: 'Lobito',
    latitude: -12.3551,
    longitude: 13.5358,
    price: '60.000',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800',
    compartments: [
      { name: 'Frente', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800' },
      { name: 'Interior', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800' },
      { name: 'Armazém', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800' }
    ],
    type: 'Loja',
    minDuration: 12,
    description: 'Loja com montra para a rua principal do Lobito. Excelente visibilidade para o seu negócio.',
    amenities: [{ icon: 'Lock', label: 'Grades' }, { icon: 'ShoppingBag', label: 'Comercial' }],
    agent: { name: 'Ana Silva', avatar: 'https://i.pravatar.cc/150?u=4', rating: 4.8, votes: 210 }
  }
];
