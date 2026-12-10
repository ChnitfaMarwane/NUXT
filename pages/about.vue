<template>
  <div class="max-w-2xl py-6">
    <p class="text-[11px] uppercase tracking-[0.28em] text-neutral-400 mb-4">
      About
    </p>
    <h1 class="font-editorial text-4xl sm:text-5xl text-black leading-tight mb-6">
      Minimalist storefront built with Nuxt 3.
    </h1>
    <p class="text-sm sm:text-base text-neutral-600 font-light leading-7 mb-5">
      This project was created as part of the Specialized Platform Development course using Nuxt 3 and Tailwind CSS.
    </p>
    <p class="text-sm sm:text-base text-neutral-600 font-light leading-7 mb-10">
      It showcases file-based routing, dynamic product routes, reusable layouts, auto-imported Vue components, custom error handling, and live product data from Fake Store API.
    </p>
    <NuxtLink to="/products" class="btn">Explore Collection</NuxtLink>
  </div>
</template>
