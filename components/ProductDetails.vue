<template>
  <div>
    <NuxtLink
      to="/products"
      class="inline-block text-[11px] uppercase tracking-[0.2em] text-neutral-500 hover:text-black mb-8 transition-colors"
    >
      &larr; Back to collection
    </NuxtLink>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div class="lg:col-span-7 bg-[#f6f6f6] flex items-center justify-center p-12 sm:p-16 min-h-[420px]">
        <img :src="product.image" :alt="product.title" decoding="async" class="detail-img mx-auto object-contain" />
      </div>

      <div class="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
        <p class="text-[11px] uppercase tracking-[0.22em] text-neutral-400 mb-3">
          {{ product.category }}
        </p>
        <h1 class="font-editorial text-3xl sm:text-4xl text-black leading-snug mb-4">
          {{ product.title }}
        </h1>
        <p class="text-lg font-medium tracking-wide text-neutral-900 pb-6 border-b border-neutral-200">
          ${{ Number(product.price).toFixed(2) }}
        </p>

        <div class="py-6 border-b border-neutral-200">
          <h2 class="text-[11px] uppercase tracking-[0.2em] text-neutral-900 mb-3">
            Description
          </h2>
          <p class="text-sm text-neutral-600 leading-7 font-light">
            {{ product.description }}
          </p>
        </div>

        <div class="pt-6">
          <NuxtLink to="/products" class="btn w-full text-center">
            Explore more items
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const { product } = defineProps(['product'])
</script>

<style scoped>
  .detail-img {
    max-width: 380px;
    max-height: 440px;
    mix-blend-mode: multiply;
  }
</style>
