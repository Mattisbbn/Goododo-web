<script setup lang="ts">
withDefaults(
  defineProps<{
    href?: string
    variant?: 'primary' | 'secondary' | 'dark'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  { href: undefined, variant: 'primary', type: 'button' },
)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : type"
    :disabled="href ? undefined : disabled"
    class="landing-focus inline-flex min-h-touch shrink-0 items-center justify-center rounded-full border-2 border-ink px-6 py-3 text-center text-base/[1.2] font-bold disabled:cursor-not-allowed disabled:border-divider disabled:bg-surface-alt disabled:text-muted lg:min-h-touch-desktop lg:px-7 motion-safe:transition-colors"
    :class="{
      'bg-lime text-ink hover:not-disabled:bg-divider hover:not-disabled:not-focus-visible:shadow-sticker':
        variant === 'primary',
      'bg-paper text-ink hover:not-disabled:not-focus-visible:shadow-sticker':
        variant === 'secondary',
      'bg-night text-paper hover:not-disabled:bg-surface-dark':
        variant === 'dark',
    }"
  >
    <slot />
  </component>
</template>
