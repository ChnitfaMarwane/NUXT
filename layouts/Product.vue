<template>
  <div class="min-h-screen flex flex-col bg-white">
    <header class="bg-white/95 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-20">
      <nav class="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <NuxtLink to="/products" class="font-editorial text-2xl sm:text-3xl tracking-[0.25em] uppercase text-black brand-link">
          NUXT MERCH
        </NuxtLink>
        <ul class="flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          <li><NuxtLink to="/" class="nav-link pb-1 hover:text-black transition-colors">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="nav-link pb-1 hover:text-black transition-colors">About</NuxtLink></li>
          <li><NuxtLink to="/products" class="nav-link pb-1 hover:text-black transition-colors">Products</NuxtLink></li>
        </ul>
      </nav>
    </header>

    <main class="max-w-7xl w-full mx-auto px-6 sm:px-10 py-12 flex-1">
      <slot />
    </main>

    <footer class="border-t border-neutral-200 mt-auto">
      <div class="max-w-7xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
        <ul class="flex gap-8">
          <li><NuxtLink to="/" class="nav-link hover:text-black transition-colors">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="nav-link hover:text-black transition-colors">About</NuxtLink></li>
          <li><NuxtLink to="/products" class="nav-link hover:text-black transition-colors">Products</NuxtLink></li>
        </ul>
        <span class="font-editorial text-base tracking-[0.25em] text-black">NUXT</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
  .nav-link.router-link-exact-active {
    color: #000000;
    border-bottom: 1px solid #000000;
  }

  .brand-link.router-link-exact-active {
    color: #000000;
  }
</style>
