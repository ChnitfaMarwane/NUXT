<template>
  <div class="space-y-12">
    <section class="bg-white border border-gray-200 rounded-lg p-8 sm:p-10">
      <p class="text-xs font-semibold uppercase tracking-wider text-[#12b488] mb-2">
        Online Catalog
      </p>
      <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
        Simple, fast product catalog.
      </h1>
      <p class="text-gray-600 max-w-2xl leading-relaxed mb-6">
        Explore electronics, jewelry, and clothing sourced from Fake Store API. Built with Nuxt 3 file-based routing, layouts, and server-side rendering.
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <NuxtLink to="/products" class="btn">Browse Products</NuxtLink>
        <NuxtLink
          to="/about"
          class="px-4 py-2 rounded-md text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          About the store
        </NuxtLink>
      </div>
    </section>

    <section>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold text-gray-900">Featured Products</h2>
        <NuxtLink to="/products" class="text-sm font-medium text-[#12b488] hover:underline">
          View all &rarr;
        </NuxtLink>
      </div>

      <div v-if="!products" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="n in 4" :key="n" class="card animate-pulse">
          <div class="h-44 bg-gray-100 rounded mb-4"></div>
          <div class="h-3 bg-gray-100 rounded w-1/3 mb-2"></div>
          <div class="h-4 bg-gray-200 rounded w-5/6 mb-2"></div>
          <div class="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div class="h-9 bg-gray-200 rounded"></div>
        </div>
      </div>

      <div v-else-if="featuredProducts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div v-for="p in featuredProducts" :key="p.id" class="min-w-0">
          <ProductCard :product="p" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
  const nuxtApp = useNuxtApp()

  const { data: products, status } = useFetch('https://fakestoreapi.com/products', {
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
