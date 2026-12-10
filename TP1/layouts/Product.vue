<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <header class="bg-white border-b border-gray-200 sticky top-0 z-20">
      <nav class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NuxtLink to="/products" class="font-bold btn brand-link">Product Merch</NuxtLink>
        <ul class="flex items-center gap-6 text-sm font-medium text-gray-600">
          <li><NuxtLink to="/" class="nav-link hover:text-[#12b488] transition-colors">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="nav-link hover:text-[#12b488] transition-colors">About</NuxtLink></li>
          <li><NuxtLink to="/products" class="nav-link hover:text-[#12b488] transition-colors">Products</NuxtLink></li>
        </ul>
      </nav>
    </header>

    <main class="max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 flex-1">
      <slot />
    </main>

    <footer class="bg-white border-t border-gray-200 mt-auto">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between text-sm text-gray-500">
        <ul class="flex gap-6">
          <li><NuxtLink to="/" class="nav-link hover:text-[#12b488] transition-colors">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="nav-link hover:text-[#12b488] transition-colors">About</NuxtLink></li>
          <li><NuxtLink to="/products" class="nav-link hover:text-[#12b488] transition-colors">Products</NuxtLink></li>
        </ul>
        <span class="text-gray-400">Nuxt Store</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
  .nav-link.router-link-exact-active {
    color: #12b488;
    font-weight: 600;
  }

  .brand-link.router-link-exact-active {
    color: #ffffff;
  }
</style>
