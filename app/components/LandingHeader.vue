<script setup lang="ts">
import { navigation } from '~/utils/site-navigation'
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
function closeMobileMenu() {
  if (!menuOpen.value) return

  menuOpen.value = false
  menuButton.value?.focus()
}
</script>

<template>
  <header
    class="landing-wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3.5 xl:py-4.5"
    @keydown.esc="closeMobileMenu"
  >
    <a href="/#haut" class="landing-focus shrink-0 max-xl:px-2">
      <picture>
        <source
          media="(min-width: 80rem)"
          srcset="/landing/goododo-logo-header.svg"
          width="200"
          height="50"
        />
        <img
          src="/landing/goododo-logo-mobile.svg"
          alt="Goododo"
          width="137"
          height="35"
        />
      </picture>
    </a>
    <button
      ref="menuButton"
      type="button"
      class="landing-focus flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-divider xl:hidden"
      aria-controls="navigation-principale"
      :aria-expanded="menuOpen"
      :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
      @click="menuOpen = !menuOpen"
    >
      <span
        v-for="line in 3"
        :key="line"
        aria-hidden="true"
        class="h-0.5 w-4.5 rounded-full bg-ink"
      />
    </button>
    <nav
      id="navigation-principale"
      aria-label="Navigation principale"
      class="w-full flex-wrap items-center gap-2 xl:flex xl:w-auto"
      :class="menuOpen ? 'flex' : 'hidden'"
    >
      <a
        v-for="link in navigation"
        :key="link.href"
        :href="link.href"
        class="landing-focus relative isolate overflow-hidden rounded-full border-2 border-divider px-4 py-2 text-nav before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-lime hover:before:scale-x-100 focus-visible:before:scale-x-100 xl:max-figma:px-2.5 motion-safe:before:transition-transform motion-safe:before:duration-300 motion-safe:before:ease-out"
        @click="menuOpen = false"
      >
        {{ link.label }}
      </a>
      <LandingButton
        href="/#inscription"
        class="w-full xl:hidden"
        @click="menuOpen = false"
      >
        Je veux mieux dormir
      </LandingButton>
    </nav>
    <LandingButton href="/#inscription" class="max-xl:hidden">
      Je veux mieux dormir
    </LandingButton>
  </header>
</template>
