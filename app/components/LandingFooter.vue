<script setup lang="ts">
import { navigation, legalNavigation } from '~/utils/site-navigation'

defineProps<{ showAccessibilityStatus?: boolean }>()

const footerNavigation = [
  ...navigation.slice(0, 3),
  { label: 'Tarifs', href: '/#tarifs' },
]
</script>

<template>
  <footer class="bg-night text-paper">
    <div
      class="landing-wrap flex flex-col gap-8 pt-12 pb-10 xl:gap-10 xl:pt-16"
    >
      <div class="flex flex-col gap-7 xl:flex-row xl:gap-20">
        <div class="flex min-w-0 flex-1 flex-col items-start gap-2.5">
          <a href="/#haut" class="landing-focus">
            <img
              src="/landing/goododo-logo-footer.svg"
              alt="Goododo"
              width="235"
              height="60"
              loading="lazy"
              decoding="async"
              class="h-auto"
            />
          </a>
          <p
            class="font-heading text-card-title font-bold text-lime xl:text-desktop-card-title"
          >
            Ton dodo, c'est notre dada.
          </p>
          <p class="text-detail/[1.5] text-night-copy xl:text-base/6">
            Fait par une équipe qui dort peu, elle aussi.
          </p>
        </div>
        <div
          class="grid grid-cols-2 gap-6 text-detail/[1.5] xl:w-[63%] xl:grid-cols-[17fr_17fr_30fr] xl:gap-12 xl:text-base/6"
        >
          <div class="hidden flex-col gap-2.5 xl:flex">
            <h2 class="text-card/[1.45] font-bold">Goododo</h2>
            <ul class="flex flex-col gap-2.5 text-night-copy">
              <li v-for="link in footerNavigation" :key="link.href">
                <a
                  :href="link.href"
                  class="hover:underline focus-visible:underline"
                  >{{ link.label }}</a
                >
              </li>
            </ul>
          </div>
          <div class="flex flex-col gap-2.5">
            <h2 class="text-strong/[1.45] font-bold xl:text-card/[1.45]">
              Nous suivre
            </h2>
            <ul class="flex flex-col gap-2.5 text-night-copy">
              <li>Instagram</li>
              <li>TikTok</li>
              <li>LinkedIn</li>
              <li>
                <a
                  href="mailto:dorian.raveneau@my-digital-school.org"
                  class="hover:underline focus-visible:underline"
                  >Contact</a
                >
              </li>
            </ul>
          </div>
          <div class="flex flex-col gap-2.5">
            <h2 class="text-strong/[1.45] font-bold xl:text-card/[1.45]">
              Le sérieux
            </h2>
            <ul class="flex flex-col gap-2.5 text-night-copy">
              <li v-for="link in legalNavigation" :key="link.href">
                <NuxtLink
                  :to="link.href"
                  class="hover:underline focus-visible:underline"
                  >{{ link.label
                  }}<template
                    v-if="
                      showAccessibilityStatus && link.href === '/accessibilite'
                    "
                  >
                    : totalement conforme</template
                  ></NuxtLink
                >
              </li>
            </ul>
          </div>
        </div>
      </div>
      <hr class="border-night-copy" />
      <p class="text-caption text-night-copy xl:text-center xl:text-note/[1.5]">
        © 2026 Goododo · Goododo est une appli de bien-être et ne remplace pas
        un avis médical. Si ton sommeil t'inquiète, parles-en à un professionnel
        de santé.
      </p>
    </div>
  </footer>
</template>
