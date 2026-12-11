<script setup>
import {ref, computed} from 'vue'
import ProductDisplay from '@/components/ProductDisplay.vue'
import ConsoleDisplay from '@/components/ConsoleDisplay.vue'
import CartPanel from '@/components/CartPanel.vue'
import {games, formatPrice} from '@/data/games.js'
import {consoles} from '@/data/consoles.js'
import './assets/App.css'

// Chaque ligne du panier : { id, title, option, price, image, quantity }
const cart = ref([])

const cartOpen = ref(false)

const cartCount = computed(() =>
  cart.value.reduce((count, item) => count + item.quantity, 0)
)

const cartTotal = computed(() =>
  cart.value.reduce((total, item) => total + item.price * item.quantity, 0)
)

const findItem = (id) => cart.value.find((item) => item.id === id)

// Si le même article (même jeu + même plateforme) est déjà là, on augmente la quantité
const addToCart = (product) => {
  const existing = findItem(product.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }
}

const increase = (id) => findItem(id).quantity += 1

const decrease = (id) => {
  const item = findItem(id)
  if (item.quantity > 1) {
    item.quantity -= 1
  } else {
    removeItem(id)
  }
}

const removeItem = (id) => {
  cart.value = cart.value.filter((item) => item.id !== id)
}

const clearCart = () => cart.value = []
</script>

<template>
  <header class="nav-bar">
    <span class="logo">Pixel<span class="logo-accent">Shop</span></span>
    <button class="cart" @click="cartOpen = true">
      Cart ({{cartCount}})
      <span v-if="cartCount" class="cart-total">{{formatPrice(cartTotal)}}</span>
    </button>
  </header>

  <CartPanel
    v-if="cartOpen"
    :items="cart"
    @close="cartOpen = false"
    @increase="increase"
    @decrease="decrease"
    @remove="removeItem"
    @clear="clearCart"
  />

  <section class="hero">
    <h1>Find your next game</h1>
    <p>GTA VI is here. Plus the best games on PlayStation, Xbox, Nintendo and PC.</p>
  </section>

  <main>
    <section class="shop-section">
      <h2 class="section-title">Games</h2>
      <div class="game-grid">
        <ProductDisplay
          v-for="game in games"
          :key="game.id"
          :game="game"
          @add-to-cart="addToCart"
        />
      </div>
    </section>

    <section class="shop-section">
      <h2 class="section-title">Consoles</h2>
      <div class="game-grid">
        <ConsoleDisplay
          v-for="item in consoles"
          :key="item.id"
          :product="item"
          @add-to-cart="addToCart"
        />
      </div>
    </section>
  </main>
</template>
