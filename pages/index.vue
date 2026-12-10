<template>
  <div class="space-y-20">
    <section class="border-b border-neutral-200 pb-16 pt-4">
      <div class="max-w-3xl">
        <p class="text-[11px] uppercase tracking-[0.28em] text-neutral-400 mb-4">
          Collection 2026
        </p>
        <h1 class="font-editorial text-5xl sm:text-6xl md:text-7xl text-black leading-[1.05] tracking-tight mb-6">
          Essential pieces, curated for everyday wear.
        </h1>
        <p class="text-sm sm:text-base text-neutral-500 font-light max-w-xl leading-relaxed mb-10">
          A minimalist catalog powered by Nuxt 3 and Fake Store API. Clean silhouettes, fast browsing, and direct product details.
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <NuxtLink to="/products" class="btn">Shop Collection</NuxtLink>
          <NuxtLink to="/about" class="btn-outline">About</NuxtLink>
        </div>
      </div>
    </section>

    <section>
      <div class="flex items-end justify-between border-b border-neutral-200 pb-4 mb-10">
        <div>
          <p class="text-[10px] uppercase tracking-[0.22em] text-neutral-400 mb-1">Curated</p>
          <h2 class="font-editorial text-2xl sm:text-3xl text-black">Selected Pieces</h2>
        </div>
        <NuxtLink
          to="/products"
          class="text-[11px] uppercase tracking-[0.2em] text-neutral-900 hover:underline"
        >
          View all &rarr;
        </NuxtLink>
      </div>

      <div v-if="!products" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        <div v-for="n in 4" :key="n" class="animate-pulse">
          <div class="aspect-[3/4] bg-neutral-100 mb-4"></div>
          <div class="h-2.5 bg-neutral-100 w-1/3 mb-2"></div>
          <div class="h-3 bg-neutral-200 w-5/6 mb-4"></div>
          <div class="h-10 bg-neutral-100"></div>
        </div>
      </div>

      <div v-else-if="featuredProducts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        <div v-for="p in featuredProducts" :key="p.id" class="min-w-0">
          <ProductCard :product="p" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  const nuxtApp = useNuxtApp()

  const { data: products } = useFetch('https://fakestoreapi.com/products', {
    key: 'products',
    server: false,
    lazy: true,
    getCachedData(key) {
      return nuxtApp.payload.data[key] || nuxtApp.static.data[key]
    }
  })

  const featuredProducts = computed(() => {
    if (!Array.isArray(products.value)) return []
    return products.value.slice(0, 4)
  })
</script>
