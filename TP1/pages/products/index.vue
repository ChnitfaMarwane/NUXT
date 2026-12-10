<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Products</h1>
        <p v-if="products" class="text-sm text-gray-500 mt-1">
          Showing {{ filteredProducts.length }} of {{ products.length }} items
        </p>
      </div>

      <input
        v-model="search"
        type="text"
        placeholder="Search products..."
        class="w-full sm:w-64 px-3 py-2 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#12b488]"
      />
    </div>

    <div v-if="categories.length" class="flex flex-wrap gap-2">
      <button
        type="button"
        @click="selectedCategory = 'all'"
        :class="[
          'px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors border',
          selectedCategory === 'all'
            ? 'bg-[#12b488] text-white border-[#12b488]'
            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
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
          'px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors border',
          selectedCategory === cat
            ? 'bg-[#12b488] text-white border-[#12b488]'
            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
        ]"
      >
        {{ cat }}
      </button>
    </div>

    <div v-if="error" class="card text-center py-10">
      <p class="text-gray-700 font-medium mb-2">Unable to load products right now.</p>
      <p class="text-sm text-gray-500 mb-4">Fake Store API may be slow or temporarily unavailable.</p>
      <button type="button" class="btn" @click="refresh">Try again</button>
    </div>

    <div v-else-if="!products" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      <div v-for="n in 8" :key="n" class="card animate-pulse">
        <div class="h-44 bg-gray-100 rounded mb-4"></div>
        <div class="h-3 bg-gray-100 rounded w-1/3 mb-2"></div>
        <div class="h-4 bg-gray-200 rounded w-5/6 mb-2"></div>
        <div class="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div class="h-9 bg-gray-200 rounded"></div>
      </div>
    </div>

    <div v-else-if="filteredProducts.length" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      <div v-for="p in filteredProducts" :key="p.id" class="min-w-0">
        <ProductCard :product="p" />
      </div>
    </div>

    <div v-else class="card text-center py-10">
      <p class="text-gray-600 text-sm">No products match your search.</p>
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

  const { data: products, status, error, refresh } = useFetch('https://fakestoreapi.com/products', {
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
