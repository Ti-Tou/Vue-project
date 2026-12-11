import ps5 from '@/assets/image/consoles/ps5/ps5.webp'
import ps5Digital from '@/assets/image/consoles/ps5/PlayStation5-Digital.webp'
import ps5Pro from '@/assets/image/consoles/ps5/PlayStation5-ProConsole.webp'
import xboxSeriesS from '@/assets/image/consoles/xbox/xbox_seris_s.png'
import xboxSeriesX from '@/assets/image/consoles/xbox/xbox_seris_x.png'
import switch2 from '@/assets/image/consoles/switch2/switch2.jpeg'
import switch2Bundle from '@/assets/image/consoles/switch2/switch2_bundle.avif'
import steamDeck from '@/assets/image/consoles/steam-deck/steam_deck.jpg'

// Catalogue des consoles du shop.
// image : la photo de la console (optionnelle, le nom s'affiche sinon).
// Une édition peut avoir sa propre image : elle remplace celle de la console.
// cover : les deux couleurs du dégradé de fond.
// editions : chaque édition a son propre prix et son propre stock.
// Les prix et les stocks sont ceux du shop (exemples).
export const consoles = [
  {
    id: 1,
    name: 'PlayStation 5',
    brand: 'Sony',
    image: null,
    cover: ['#0b1f4d', '#2f6fde'],
    details: ['4K gaming', 'DualSense controller included', 'Ultra-fast SSD'],
    editions: [
      { id: 'standard', name: 'Standard', image: ps5, price: 549.99, quantity: 10 },
      { id: 'digital', name: 'Digital', image: ps5Digital, price: 499.99, quantity: 4 },
      { id: 'pro', name: 'Pro', image: ps5Pro, price: 799.99, quantity: 0 }
    ]
  },
  {
    id: 2,
    name: 'Xbox Series',
    brand: 'Microsoft',
    image: null,
    cover: ['#0a2e0a', '#1fa34a'],
    details: ['Game Pass ready', 'Quick Resume', 'Controller included'],
    editions: [
      { id: 'series-s', name: 'Series S', image: xboxSeriesS, price: 349.99, quantity: 15 },
      { id: 'series-x', name: 'Series X', image: xboxSeriesX, price: 599.99, quantity: 7 }
    ]
  },
  {
    id: 3,
    name: 'Nintendo Switch 2',
    brand: 'Nintendo',
    image: null,
    cover: ['#b3001b', '#ff4554'],
    details: ['Play at home or on the go', '1080p handheld screen', 'Joy-Con 2 included'],
    editions: [
      { id: 'standard', name: 'Standard', image: switch2, price: 469.99, quantity: 3 },
      { id: 'mario-kart', name: 'Mario Kart World Bundle', image: switch2Bundle, price: 509.99, quantity: 12 }
    ]
  },
  {
    id: 4,
    name: 'Steam Deck OLED',
    brand: 'Valve',
    image: steamDeck,
    cover: ['#111827', '#4b6b8f'],
    details: ['Handheld gaming PC', 'HDR OLED screen', 'Your Steam library on the go'],
    editions: [
      { id: '512gb', name: '512 GB', price: 549.00, quantity: 9 },
      { id: '1tb', name: '1 TB', price: 679.00, quantity: 0 }
    ]
  }
]
