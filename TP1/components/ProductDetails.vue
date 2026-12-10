<template>
  <div>
    <NuxtLink to="/products" class="inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-[#12b488] mb-6 transition-colors">
      &larr; Back to products
    </NuxtLink>

    <div class="card p-6 sm:p-10">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div class="flex items-center justify-center p-6 bg-white rounded-lg border border-gray-100">
          <img :src="product.image" :alt="product.title" decoding="async" class="mx-auto object-contain" />
        </div>

        <div class="min-w-0">
          <p class="text-xs uppercase tracking-wider text-[#12b488] font-semibold mb-2">
            {{ product.category }}
          </p>
          <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-4">
            {{ product.title }}
          </h2>
          <p class="text-2xl font-bold text-gray-900 mb-6">
            ${{ Number(product.price).toFixed(2) }}
          </p>
          <h3 class="text-sm font-semibold text-gray-700 border-b border-gray-200 pb-2 mb-3">
            Product description
          </h3>
          <p class="text-gray-600 leading-relaxed">
            {{ product.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const { product } = defineProps(['product'])
</script>

<style scoped>
  img {
    max-width: 340px;
    max-height: 340px;
  }
</style>
