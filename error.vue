<template>
  <div class="min-h-screen flex items-center justify-center px-6 bg-white">
    <div class="max-w-md w-full text-center border border-neutral-200 p-12">
      <p class="font-editorial text-7xl text-black">{{ error.statusCode }}</p>
      <p class="mt-4 text-xs uppercase tracking-[0.25em] text-neutral-900">Page unavailable</p>
      <p class="mt-3 text-sm text-neutral-500">{{ error.message }}</p>
      <button class="btn mt-8" @click="handleClearError">Return Home</button>
    </div>
  </div>
</template>

<script setup>
  defineProps(['error'])

  const handleClearError = () => clearError({ redirect: '/' })
</script>
