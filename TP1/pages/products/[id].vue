<template>
  <div>
    <ProductDetails :product="product" />
  </div>
</template>

<script setup>
  definePageMeta({
    layout: 'product'
  })

  const { id } = useRoute().params
  const uri = 'https://fakestoreapi.com/products/' + id
  const nuxtApp = useNuxtApp()

  const { data: product } = await useFetch(uri, {
    key: id,
    getCachedData(key) {
      const cached = nuxtApp.payload.data[key] || nuxtApp.static.data[key]
      if (cached) return cached
      const list = nuxtApp.payload.data.products || nuxtApp.static.data.products
      if (Array.isArray(list)) {
        return list.find((item) => String(item.id) === String(key))
      }
    }
  })

  if (!product.value) {
    throw createError({ statusCode: 404, statusMessage: 'Product does not exist', fatal: true })
  }
</script>
