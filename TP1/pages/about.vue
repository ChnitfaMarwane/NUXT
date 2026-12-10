<template>
  <div class="bg-white border border-gray-200 rounded-lg p-8 sm:p-10 max-w-3xl">
    <p class="text-xs font-semibold uppercase tracking-wider text-[#12b488] mb-2">
      About
    </p>
    <h1 class="text-3xl font-bold text-gray-900 mb-4">About Nuxt Store</h1>
    <p class="text-gray-600 leading-relaxed mb-4">
      This application is built with Nuxt 3 and Tailwind CSS as part of the Specialized Platform Development course.
    </p>
    <p class="text-gray-600 leading-relaxed mb-6">
      It demonstrates file-based routing, dynamic routes, custom layouts, auto-imported Vue components, custom error handling, and API data fetching from Fake Store API.
    </p>
    <NuxtLink to="/products" class="btn">View Products</NuxtLink>
  </div>
</template>
