<script setup>
import {ref, computed} from 'vue'
import {formatPrice} from '@/data/games.js'

const props = defineProps({
  product: { type: Object, required: true }
})

const emit = defineEmits(['add-to-cart'])

const selectedEdition = ref(0)

const edition = computed(() => props.product.editions[selectedEdition.value])

const quantity = computed(() => edition.value.quantity)

const instock = computed(() => quantity.value > 0)

// L'image de l'édition choisie, sinon celle de la console
const image = computed(() => edition.value.image || props.product.image)

// Le dégradé ne s'affiche que s'il n'y a pas de photo
const coverStyle = computed(() => image.value ? {} : {
  background: `linear-gradient(135deg, ${props.product.cover[0]}, ${props.product.cover[1]})`
})

const UpdateEdition = (index) => {
  selectedEdition.value = index
}

const addToCart = () => emit('add-to-cart', {
  id: `console-${props.product.id}-${edition.value.id}`,
  title: props.product.name,
  option: edition.value.name,
  price: edition.value.price,
  image: image.value
})
</script>

<template>
  <article class="game-card">
    <div class="game-cover" :class="{ 'console-photo': image }" :style="coverStyle">
      <img v-if="image" :src="image" :alt="`${product.name} ${edition.name}`" class="game-cover-image" />
      <h2 v-else class="console-cover-title">{{product.name}}</h2>
      <span class="game-genre">{{product.brand}}</span>
    </div>

    <div class="game-info">
      <div class="game-header">
        <h3>{{product.name}}</h3>
        <span class="price">{{formatPrice(edition.price)}}</span>
      </div>

      <p v-if="quantity > 10" class="stock in-stock">In Stock</p>
      <p v-else-if="quantity > 0" class="stock low-stock">Only {{quantity}} left</p>
      <p v-else class="stock out-stock">Out of Stock</p>

      <ul class="details">
        <li v-for="detail in product.details" :key="detail">{{detail}}</li>
      </ul>

      <div class="platforms">
        <button v-for="(item, index) in product.editions"
          :key="item.id"
          class="platform"
          :class="{ active: index === selectedEdition, empty: item.quantity === 0 }"
          @click="UpdateEdition(index)"
        >
          {{item.name}}
        </button>
      </div>

      <button class="button"
        :class="{ disabledButton: !instock }"
        :disabled="!instock"
        @click="addToCart"
      >
        Add to Cart
      </button>
    </div>
  </article>
</template>
