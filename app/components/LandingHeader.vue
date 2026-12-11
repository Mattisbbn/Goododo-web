<script setup lang="ts">
import { useLandingScroll } from '~/composables/useLandingScroll'
import { navigation } from '~/utils/site-navigation'
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
const scrollToSection = useLandingScroll(() => {
  menuOpen.value = false
})

function closeMobileMenu() {
  if (!menuOpen.value) return

  menuOpen.value = false
  menuButton.value?.focus()
}
</script>

<template>
  <header
    class="landing-wrap flex flex-wrap items-center justify-between gap-x-4 py-3.5 xl:gap-y-3 xl:py-4.5"
    @keydown.esc="closeMobileMenu"
  >
    <a
      href="/"
      class="landing-focus shrink-0 max-xl:px-2"
      @click="scrollToSection($event, 'haut')"
    >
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
      class="landing-focus header-pill flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-divider xl:hidden"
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
      class="mobile-menu w-full xl:w-auto"
      :class="{ 'mobile-menu-open': menuOpen }"
    >
      <div class="min-h-0 max-xl:overflow-hidden xl:contents">
        <div
          class="flex flex-wrap items-center gap-2 max-xl:px-1 max-xl:pt-3 max-xl:pb-1 xl:px-0"
        >
          <a
            v-for="link in navigation"
            :key="link.href"
            :href="link.href"
            class="landing-focus header-pill rounded-full border-2 border-divider px-4 py-2 text-nav xl:max-figma:px-2.5"
            @click="scrollToSection($event, link.section)"
          >
            {{ link.label }}
          </a>
          <LandingButton
            href="/#inscription"
            class="header-pill header-cta w-full xl:hidden"
            @click="scrollToSection($event, 'inscription')"
          >
            Je veux mieux dormir
          </LandingButton>
        </div>
      </div>
    </nav>
    <LandingButton
      href="/#inscription"
      class="header-pill header-cta max-xl:hidden"
      @click="scrollToSection($event, 'inscription')"
    >
      Je veux mieux dormir
    </LandingButton>
  </header>
</template>

<style scoped>
@media (width < 80rem) {
  .mobile-menu {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    visibility: hidden;
    interactivity: inert;
    transition:
      grid-template-rows 300ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 200ms ease,
      visibility 300ms;
  }

  .mobile-menu-open {
    grid-template-rows: 1fr;
    opacity: 1;
    visibility: visible;
    interactivity: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    .mobile-menu {
      transition: none;
    }
  }
}

.header-pill {
  --pill-fill: var(--color-lime);
  background-image: linear-gradient(var(--pill-fill), var(--pill-fill));
  background-position: left center;
  background-repeat: no-repeat;
  background-size: 0 100%;
  transition:
    background-size 400ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 180ms ease;
}

.header-cta {
  --pill-fill: var(--color-divider);
}

.header-cta:hover {
  background-color: var(--color-lime);
}

.header-pill:hover,
.header-pill:focus-visible {
  background-size: 100% 100%;
}

@media (prefers-reduced-motion: reduce) {
  .header-pill {
    transition-duration: 160ms;
  }
}
</style>
