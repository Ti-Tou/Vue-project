<script setup>
import {computed} from 'vue'
import {formatPrice} from '@/utils/format.js'

const props = defineProps({
  items: { type: Array, required: true }
})

const emit = defineEmits(['close', 'increase', 'decrease', 'remove', 'clear'])

const itemCount = computed(() =>
  props.items.reduce((count, item) => count + item.quantity, 0)
)

const total = computed(() =>
  props.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)
</script>

<template>
  <div class="cart-overlay" @click="emit('close')"></div>

  <aside class="cart-panel">
    <div class="cart-panel-header">
      <h2>Your cart <span class="cart-count">({{itemCount}})</span></h2>
      <button class="cart-close" @click="emit('close')" aria-label="Close cart">✕</button>
    </div>

    <p v-if="items.length === 0" class="cart-empty">Your cart is empty.</p>

    <ul v-else class="cart-items">
      <li v-for="item in items" :key="item.id" class="cart-item">
        <img v-if="item.image" :src="item.image" :alt="item.title" class="cart-item-image" />

        <div class="cart-item-info">
          <p class="cart-item-title">{{item.title}}</p>
          <p class="cart-item-option">{{item.option}}</p>
          <p class="cart-item-unit">{{formatPrice(item.price)}} each</p>

          <div class="cart-item-actions">
            <div class="quantity">
              <button @click="emit('decrease', item.id)" aria-label="Remove one">−</button>
              <span>{{item.quantity}}</span>
              <button @click="emit('increase', item.id)" aria-label="Add one">+</button>
            </div>
            <button class="cart-item-remove" @click="emit('remove', item.id)">Remove</button>
          </div>
        </div>

        <p class="cart-item-total">{{formatPrice(item.price * item.quantity)}}</p>
      </li>
    </ul>

    <div v-if="items.length" class="cart-panel-footer">
      <div class="cart-summary">
        <span>Total</span>
        <span class="cart-summary-total">{{formatPrice(total)}}</span>
      </div>
      <button class="cart-clear" @click="emit('clear')">Empty cart</button>
    </div>
  </aside>
</template>
