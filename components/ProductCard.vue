<template>
  <div class="card group flex flex-col justify-between min-w-0">
    <div class="min-w-0">
      <NuxtLink :to="`/products/${product.id}`" class="block bg-[#f6f6f6] aspect-[3/4] flex items-center justify-center p-8 overflow-hidden">
        <img
          :src="product.image"
          :alt="product.title"
          loading="lazy"
          decoding="async"
          class="thumb transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </NuxtLink>

      <div class="pt-4 min-w-0">
        <p class="text-[10px] uppercase tracking-[0.18em] text-neutral-400 truncate">
          {{ product.category }}
        </p>
        <div class="mt-1.5 flex items-baseline justify-between gap-3 min-w-0">
          <NuxtLink
            :to="`/products/${product.id}`"
            class="text-xs uppercase tracking-[0.06em] text-neutral-900 truncate hover:underline"
            :title="product.title"
          >
            {{ product.title }}
          </NuxtLink>
          <span class="text-xs font-medium text-neutral-900 shrink-0">
            ${{ Number(product.price).toFixed(2) }}
          </span>
        </div>
      </div>
    </div>

    <NuxtLink :to="`/products/${product.id}`" class="block mt-4">
      <span class="btn-outline w-full text-center py-2.5">View details</span>
    </NuxtLink>
  </div>
</template>

<script setup>
  const { product } = defineProps(['product'])
</script>

<style scoped>
  .thumb {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
</style>
