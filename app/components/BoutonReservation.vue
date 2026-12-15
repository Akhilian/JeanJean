<script setup lang="ts">
defineProps<{
  /** Reste fixé en bas de l'écran, même sur grand écran. */
  toujoursVisible?: boolean
}>()
</script>

<template>
  <div
    class="fixed bottom-0 left-0 right-0 text-center pb-8"
    :class="{ 'md:relative': !toujoursVisible }"
  >
    <a
      href="https://bookings.zenchef.com/results?rid=361804&pid=1001"
      class="bg-brunFonce text-3xl px-8 py-2 text-white rounded-full drop-shadow-lg"
    >Réserver</a>
  </div>
</template>
