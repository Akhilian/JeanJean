<template>
  <main class="text-vert font-fraunces bg-ocre">
    <div class="flex flex-col md:flex-row h-screen border-solid border-t-8 border-white">
      <div class="basis-1/2 bg-ocre flex flex-col pb-16 md:pb-0">
        <DescriptionBistrot class="p-8" />
        <MenuBistrot class="mx-auto" />
        <BoutonReservation />
      </div>
      <div class="basis-1/2 py-24 md:py-0 grid justify-items-start bg-cover bg-fond-jeanjean bg-right-top">
        <AdresseEtDetails />
      </div>
    </div>
  </main>
</template>
