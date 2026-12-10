<template>
  <div class="card flex flex-col justify-between min-w-0 hover:shadow-md transition-shadow">
    <div class="min-w-0">
      <div class="h-44 flex items-center justify-center p-4 bg-white rounded-md">
        <img :src="product.image" :alt="product.title" loading="lazy" decoding="async" class="thumb" />
      </div>
      <p class="text-xs uppercase tracking-wide text-gray-400 mt-3 truncate">
        {{ product.category }}
      </p>
      <p class="font-semibold text-gray-800 mt-1 truncate" :title="product.title">
        {{ product.title }}
      </p>
      <p class="text-base font-bold text-gray-900 mt-2">
        ${{ Number(product.price).toFixed(2) }}
      </p>
    </div>

    <NuxtLink :to="`/products/${product.id}`" class="block mt-4">
      <span class="btn w-full text-center">View details</span>
    </NuxtLink>
  </div>
</template>

<script setup>
  const { product } = defineProps(['product'])
</script>

<style scoped>
  .thumb {
    max-height: 140px;
    max-width: 100%;
    object-fit: contain;
    margin: 0 auto;
  }
</style>
