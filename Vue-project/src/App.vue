<script setup>
import {ref} from 'vue'
import ProductDisplay from '@/components/ProductDisplay.vue'
import './assets/App.css'

const cart = ref(0)

const addToCart = () => cart.value += 1
</script>

<template>
  <header class="nav-bar">
    <span class="logo">Vue Project</span>
    <div class="cart">Cart ({{cart}})</div>
  </header>
  <ProductDisplay @add-to-cart="addToCart" />
</template>
