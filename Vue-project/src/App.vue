<script setup>
import {ref} from 'vue'

const product = ref('boots')

</script>

<template>
  <div class = "product-display">
    <div class = "product-container">
      <div class = "produt-info">
        <h1>{{product}}</h1>  
      </div>
    </div>
  </div>
</template>

