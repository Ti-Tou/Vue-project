<script setup>
import {ref, computed} from 'vue'
import socks from '../assets/image/socks.jpg'
import blueSocks from '../assets/image/socks-blue.jpg'

const emit = defineEmits(['add-to-cart'])

const product = ref('socks')

const brand = ref('Vue Mastery')

const selectedVariant = ref(0)

const details = ref(['80% cotton', '20% polyester', 'Gender-neutral'])

const variants = ref([
  {id: 1, color: 'white', image: socks , quantity: 10},
  {id: 2, color: 'blue', image: blueSocks, quantity: 30}
])

const image = computed(() =>{
  return variants.value[selectedVariant.value].image
})

const quantity = computed(() => variants.value[selectedVariant.value].quantity)

const instock = computed(() => quantity.value > 0)

const addToCart = () => emit('add-to-cart')

const UpdateVariant = (index) => {
  selectedVariant.value = index
}

const title = computed(() => `${brand.value} ${product.value}`)
</script>

<template>
  <div class = "product-display">
    <div class = "product-container">
      <div class = "product-image">
        <img v-bind:src="image"/>
      </div>
      <div class = "product-info">
        <h1>{{title}}</h1>
        <p v-if="quantity > 10" class="stock in-stock">In Stock</p>
        <p v-else-if="quantity > 0" class="stock low-stock">Almost sold out</p>
        <p v-else class="stock out-stock">Out of Stock</p>

        <ul class="details">
          <li v-for="detail in details" :key="detail">{{detail}}</li>
        </ul>

        <div class="variants">
          <div v-for="(variant, index) in variants"
            :key="variant.id"
            class="color-circle"
            :class="{ active: index === selectedVariant }"
            :style="{ backgroundColor: variant.color }"
            :title="variant.color"
            @mouseover="UpdateVariant(index)"
          ></div>
        </div>
        <button class = "button"
        :class="{disabledButton : !instock }"
        v-on:click="addToCart"
        :disabled="!instock"
        >
        Add to Cart</button>

      </div>
    </div>
  </div>
</template>
