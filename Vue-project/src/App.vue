<script setup>
import {ref} from 'vue'
import socks from './assets/image/socks.jpg'
import blueSocks from './assets/image/socks-blue.jpg'
import './assets/App.css'
const inventory = ref(10)

const product = ref('socks')

const image = ref(socks)

const details = ref(['80% cotton', '20% polyester', 'Gender-neutral'])

const variants = ref([
  {id: 1, color: 'white', image: socks},
  {id: 2, color: 'blue', image: blueSocks}
])

const cart = ref(0)

const addToCart = () =>   cart.value += 1

const UpdateImage = (variantImage) => {
  image.value = variantImage
}
</script>

<template>
  <header class="nav-bar">
    <span class="logo">Vue Project</span>
    <div class="cart">Cart ({{cart}})</div>
  </header>
  <div class = "product-display">
    <div class = "product-container">
      <div class = "product-image">
        <img v-bind:src="image"/>
      </div>
      <div class = "product-info">
        <h1>{{product}}</h1>
        <p v-if="inventory > 10" class="stock in-stock">In Stock</p>
        <p v-else-if="inventory <= 10 && inventory > 0" class="stock low-stock">Almost sold out</p>
        <p v-else class="stock out-stock">Out of Stock</p>

        <ul class="details">
          <li v-for="detail in details" :key="detail">{{detail}}</li>
        </ul>

        <div class="variants">
          <div v-for="variant in variants"
            :key="variant.id"
            class="variant"
            :class="{ active: image === variant.image }"
            @mouseover="UpdateImage(variant.image)"
          >
            <span class="swatch" :style="{ backgroundColor: variant.color }"></span>
            {{variant.color}}
          </div>
        </div>
        <button class = "button" v-on:click="addToCart">Add to Cart</button>

      </div>
    </div>
  </div>
</template>


