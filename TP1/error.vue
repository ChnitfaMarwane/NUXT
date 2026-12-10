<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="max-w-sm w-full text-center card py-8">
      <p class="text-6xl font-bold text-[#12b488]">{{ error.statusCode }}</p>
      <p class="mt-3 text-2xl font-semibold text-gray-800">Ooops.</p>
      <p class="mt-2 text-sm text-gray-600">{{ error.message }}</p>
      <button class="btn mt-6" @click="handleClearError">Go Home</button>
    </div>
  </div>
</template>

<script setup>
  defineProps(['error'])

  const handleClearError = () => clearError({ redirect: '/' })
</script>
