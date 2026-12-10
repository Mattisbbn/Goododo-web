<script setup lang="ts">
const notifications = [
  {
    time: 'maintenant',
    text: 'Ta fenêtre de sommeil commence dans 30 min. Pyjama ?',
    style: 'hidden bg-paper xl:-top-15 xl:-left-36 xl:flex xl:-rotate-5',
  },
  {
    time: 'ce matin',
    text: '3 nuits notées cette semaine. Même la toute petite compte.',
    style:
      'top-[351px] left-[139px] z-10 flex -rotate-[0.47deg] bg-pink xl:top-[465px] xl:left-[259px] xl:rotate-[8deg]',
  },
]
</script>

<template>
  <div
    class="relative mb-4 h-[430px] w-[350px] shrink-0 max-[24.375rem]:[zoom:.83] xl:mb-0 xl:h-140 xl:w-117.5"
  >
    <img
      src="/landing/v5-desktop-forme-deco-provisoire.svg"
      width="440"
      height="440"
      alt=""
      class="absolute top-[70px] left-[15px] hidden max-w-none xl:block"
    />

    <div
      v-for="notification in notifications"
      :key="notification.time"
      class="absolute w-[217px] flex-col gap-1.5 rounded-card border-2 border-ink p-5 text-ink shadow-sticker xl:w-[290px] xl:rounded-card-wide xl:p-7"
      :class="notification.style"
    >
      <p
        class="flex items-center gap-2 text-tag font-bold tracking-tag xl:text-caption"
      >
        <span
          class="size-5 shrink-0 rounded-icon border border-ink bg-lime"
          aria-hidden="true"
        />
        Goododo · {{ notification.time }}
      </p>
      <p class="text-strong font-bold xl:text-card">
        {{ notification.text }}
      </p>
    </div>

    <img
      src="/landing/landing-hero-accueil-soir.webp"
      width="580"
      height="1120"
      alt="Accueil Goododo le soir, avec la fenêtre de sommeil conseillée avant une garde de nuit."
      fetchpriority="high"
      class="absolute top-0 left-[70px] h-full w-[210px] rounded-preview border-3 border-violet object-cover shadow-card xl:left-22.5 xl:w-72.5 xl:rounded-card"
    />
  </div>
</template>
