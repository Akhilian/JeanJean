<script setup lang="ts">
const { menuPages } = useAppConfig()

useHead({ title: 'Le menu - Jeanjean' })
</script>

<template>
  <main class="min-h-screen bg-ocre text-vert font-fraunces pb-28">
    <header class="max-w-3xl mx-auto p-4 flex items-center justify-between">
      <NuxtLink
        to="/"
        class="text-lg"
      >
        ← Accueil
      </NuxtLink>
      <a
        href="/menu.pdf"
        class="text-lg underline"
        download="menu-jeanjean.pdf"
      >
        PDF
      </a>
    </header>

    <h1 class="sr-only">
      Le menu du moment
    </h1>

    <div class="max-w-3xl mx-auto px-2 flex flex-col gap-4">
      <img
        v-for="(src, index) in menuPages"
        :key="src"
        :src="src"
        :alt="`Menu, page ${index + 1}`"
        :loading="index === 0 ? 'eager' : 'lazy'"
        class="w-full h-auto bg-white drop-shadow-lg"
      >
    </div>

    <BoutonReservation toujours-visible />
  </main>
</template>
