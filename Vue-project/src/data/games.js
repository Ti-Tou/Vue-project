import gta6 from '@/assets/image/games/gta6.jpeg'
import eldenRing from '@/assets/image/games/eldenRing.jpeg'
import marioKartWorld from '@/assets/image/games/mariokartWorld.avif'
import minecraft from '@/assets/image/games/minecraft.jpeg'
import silksong from '@/assets/image/games/HollowKnight_Silksong.jpeg'
import rdr2 from '@/assets/image/games/rdd2.jpeg'

// Catalogue des jeux du shop.
// image : la jaquette du jeu.
// cover : les deux couleurs du dégradé affiché autour de la jaquette.
// platforms : chaque plateforme a son propre stock.
// Les prix et les stocks sont ceux du shop (exemples).
export const games = [
  {
    id: 1,
    title: 'Grand Theft Auto VI',
    image: gta6,
    genre: 'Open world',
    price: 79.99,
    cover: ['#ff4fa3', '#ff9a3c'],
    details: ['Rockstar Games', 'State of Leonida', 'Released Nov 2026'],
    platforms: [
      { id: 'ps5', name: 'PS5', quantity: 8 },
      { id: 'xbox', name: 'Xbox Series', quantity: 25 }
    ]
  },
  {
    id: 2,
    title: 'Elden Ring',
    image: eldenRing,
    genre: 'Action RPG',
    price: 59.99,
    cover: ['#2a2216', '#d4a84b'],
    details: ['FromSoftware', 'Open-world fantasy', 'PEGI 16'],
    platforms: [
      { id: 'ps5', name: 'PS5', quantity: 14 },
      { id: 'xbox', name: 'Xbox Series', quantity: 0 },
      { id: 'pc', name: 'PC', quantity: 30 }
    ]
  },
  {
    id: 3,
    title: 'Mario Kart World',
    image: marioKartWorld,
    genre: 'Racing',
    price: 79.99,
    cover: ['#d61f26', '#ffcc00'],
    details: ['Nintendo', 'Up to 24 racers', 'PEGI 3'],
    platforms: [
      { id: 'switch2', name: 'Switch 2', quantity: 5 }
    ]
  },
  {
    id: 4,
    title: 'Minecraft',
    image: minecraft,
    genre: 'Sandbox',
    price: 29.99,
    cover: ['#3b7a2a', '#8b5a2b'],
    details: ['Mojang Studios', 'Survival and creative modes', 'PEGI 7'],
    platforms: [
      { id: 'ps5', name: 'PS5', quantity: 20 },
      { id: 'xbox', name: 'Xbox Series', quantity: 12 },
      { id: 'switch', name: 'Switch', quantity: 3 },
      { id: 'pc', name: 'PC', quantity: 40 }
    ]
  },
  {
    id: 5,
    title: 'Hollow Knight: Silksong',
    image: silksong,
    genre: 'Metroidvania',
    price: 19.99,
    cover: ['#2b0f14', '#c0283b'],
    details: ['Team Cherry', 'Hand-drawn 2D', 'Released Sep 2025'],
    platforms: [
      { id: 'ps5', name: 'PS5', quantity: 9 },
      { id: 'xbox', name: 'Xbox Series', quantity: 6 },
      { id: 'switch', name: 'Switch', quantity: 0 },
      { id: 'pc', name: 'PC', quantity: 50 }
    ]
  },
  {
    id: 6,
    title: 'Red Dead Redemption 2',
    image: rdr2,
    genre: 'Western',
    price: 39.99,
    cover: ['#3d0a0a', '#b33a1a'],
    details: ['Rockstar Games', 'Open-world western', 'PEGI 18'],
    platforms: [
      { id: 'ps4', name: 'PS4', quantity: 11 },
      { id: 'xboxone', name: 'Xbox One', quantity: 2 },
      { id: 'pc', name: 'PC', quantity: 18 }
    ]
  }
]

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(price)
