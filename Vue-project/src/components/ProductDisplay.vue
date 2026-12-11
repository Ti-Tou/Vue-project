<script setup>
import {ref, computed} from 'vue'
import {formatPrice} from '@/data/games.js'

const props = defineProps({
  game: { type: Object, required: true }
})

const emit = defineEmits(['add-to-cart'])

const selectedPlatform = ref(0)

const platform = computed(() => props.game.platforms[selectedPlatform.value])

const quantity = computed(() => platform.value.quantity)

const instock = computed(() => quantity.value > 0)

const coverStyle = computed(() => ({
  background: `linear-gradient(135deg, ${props.game.cover[0]}, ${props.game.cover[1]})`
}))

const UpdatePlatform = (index) => {
  selectedPlatform.value = index
}

const addToCart = () => emit('add-to-cart', {
  id: `game-${props.game.id}-${platform.value.id}`,
  title: props.game.title,
  option: platform.value.name,
  price: props.game.price,
  image: props.game.image
})
</script>

<template>
  <article class="game-card">
    <div class="game-cover" :style="coverStyle">
      <img :src="game.image" :alt="game.title" class="game-cover-image" />
      <span class="game-genre">{{game.genre}}</span>
    </div>

    <div class="game-info">
      <div class="game-header">
        <h3>{{game.title}}</h3>
        <span class="price">{{formatPrice(game.price)}}</span>
      </div>

      <p v-if="quantity > 10" class="stock in-stock">In Stock</p>
      <p v-else-if="quantity > 0" class="stock low-stock">Only {{quantity}} left</p>
      <p v-else class="stock out-stock">Out of Stock</p>

      <ul class="details">
        <li v-for="detail in game.details" :key="detail">{{detail}}</li>
      </ul>

      <div class="platforms">
        <button v-for="(item, index) in game.platforms"
          :key="item.id"
          class="platform"
          :class="{ active: index === selectedPlatform, empty: item.quantity === 0 }"
          @click="UpdatePlatform(index)"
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
