<script setup lang="ts">
const { menuPages } = useAppConfig()

useHead({ title: 'Le menu - Jeanjean' })
</script>

<template>
  <main class="min-h-screen bg-ocre text-vert font-fraunces pb-28">
    <header class="max-w-3xl mx-auto p-4 flex items-center justify-between">
      <NuxtLink
        to="/"
        class="text-lg flex items-center gap-2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-5 h-5"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
        Accueil
      </NuxtLink>
      <a
        href="/menu.pdf"
        class="text-lg underline underline-offset-4"
        download="menu-jeanjean.pdf"
      >
        Télécharger le PDF
      </a>
    </header>

    <h1 class="sr-only">
      Le menu du moment
    </h1>

    <div class="max-w-3xl mx-auto px-2 flex flex-col gap-4">
      <img
        v-for="(page, index) in menuPages"
        :key="page.src"
        :src="page.src"
        :width="page.width"
        :height="page.height"
        :alt="`Menu, page ${index + 1}`"
        :loading="index === 0 ? 'eager' : 'lazy'"
        class="w-full h-auto bg-white drop-shadow-lg"
      >
    </div>

    <BoutonReservation toujours-visible />
  </main>
</template>
