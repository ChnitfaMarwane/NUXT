<template>
  <div class="space-y-10">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-neutral-200 pb-6">
      <div>
        <p class="text-[10px] uppercase tracking-[0.22em] text-neutral-400 mb-1">Catalog</p>
        <h1 class="font-editorial text-4xl text-black">All Products</h1>
      </div>

      <div class="flex items-center gap-6">
        <span v-if="products" class="text-[11px] uppercase tracking-[0.18em] text-neutral-400">
          {{ filteredProducts.length }} Items
        </span>
        <input
          v-model="search"
          type="text"
          placeholder="SEARCH"
          class="w-full md:w-56 pb-1.5 text-xs tracking-[0.12em] bg-transparent border-b border-neutral-300 placeholder:text-neutral-400 focus:outline-none focus:border-black transition-colors"
        />
      </div>
    </div>

    <div v-if="categories.length" class="flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.18em]">
      <button
        type="button"
        @click="selectedCategory = 'all'"
        :class="[
          'pb-1 transition-colors',
          selectedCategory === 'all'
            ? 'text-black border-b border-black font-medium'
            : 'text-neutral-400 hover:text-black'
        ]"
      >
        All
      </button>
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        @click="selectedCategory = cat"
        :class="[
          'pb-1 transition-colors',
          selectedCategory === cat
            ? 'text-black border-b border-black font-medium'
            : 'text-neutral-400 hover:text-black'
        ]"
      >
        {{ cat }}
      </button>
    </div>

    <div v-if="error" class="border border-neutral-200 text-center py-16 px-6">
      <p class="text-xs uppercase tracking-[0.2em] text-neutral-900 mb-2">Unable to load catalog</p>
      <p class="text-sm text-neutral-500 font-light mb-6">Fake Store API did not respond in time.</p>
      <button type="button" class="btn" @click="refresh">Try again</button>
    </div>

    <div v-else-if="!products" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
      <div v-for="n in 8" :key="n" class="animate-pulse">
        <div class="aspect-[3/4] bg-neutral-100 mb-4"></div>
        <div class="h-2.5 bg-neutral-100 w-1/3 mb-2"></div>
        <div class="h-3 bg-neutral-200 w-5/6 mb-4"></div>
        <div class="h-10 bg-neutral-100"></div>
      </div>
    </div>

    <div v-else-if="filteredProducts.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
      <div v-for="p in filteredProducts" :key="p.id" class="min-w-0">
        <ProductCard :product="p" />
      </div>
    </div>

    <div v-else class="border border-neutral-200 text-center py-16">
      <p class="text-xs uppercase tracking-[0.2em] text-neutral-500">No items match your search</p>
    </div>
  </div>
</template>

<script setup>
  definePageMeta({
    layout: 'product'
  })

  const nuxtApp = useNuxtApp()
  const search = ref('')
  const selectedCategory = ref('all')

  const { data: products, error, refresh } = useFetch('https://fakestoreapi.com/products', {
    key: 'products',
    server: false,
    lazy: true,
    getCachedData(key) {
      return nuxtApp.payload.data[key] || nuxtApp.static.data[key]
    }
  })

  const categories = computed(() => {
    if (!Array.isArray(products.value)) return []
    return [...new Set(products.value.map((p) => p.category))]
  })

  const filteredProducts = computed(() => {
    if (!Array.isArray(products.value)) return []
    const query = search.value.trim().toLowerCase()
    return products.value.filter((p) => {
      const matchesCategory = selectedCategory.value === 'all' || p.category === selectedCategory.value
      const matchesSearch = !query || p.title.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  })
</script>
