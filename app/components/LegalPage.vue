<script setup lang="ts">
const { title, intro } = defineProps<{ title: string; intro: string }>()

useSeoMeta({
  title: () => `${title} | Goododo`,
  description: () => intro,
})
</script>

<template>
  <div class="bg-paper font-sans text-ink [font-optical-sizing:none]">
    <LandingHeader />
    <main
      class="legal-content mx-auto flex w-[calc(100%-40px)] max-w-[760px] flex-col gap-7 pt-8 pb-14 text-detail [overflow-wrap:anywhere] lg:gap-9 lg:pt-16 lg:pb-section lg:text-base/6"
    >
      <header class="space-y-3">
        <nav
          aria-label="Fil d’Ariane"
          class="text-caption text-muted lg:text-note"
        >
          <NuxtLink to="/">Accueil</NuxtLink>
          <span aria-hidden="true"> › </span>
          <span aria-current="page">{{ title }}</span>
        </nav>
        <h1 class="font-heading text-mobile-heading font-bold lg:text-heading">
          {{ title }}
        </h1>
        <p class="text-caption text-muted lg:text-note">
          Mis à jour le <time datetime="2026-12-09">9 décembre 2026</time>
        </p>
        <p class="text-intro lg:text-lead">{{ intro }}</p>
      </header>
      <slot />
    </main>
    <LandingFooter />
  </div>
</template>

<style scoped>
.legal-content :deep(a) {
  text-decoration: underline;
  text-underline-offset: 0.15em;
}
</style>
