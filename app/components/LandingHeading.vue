<script setup lang="ts">
defineProps<{
  tag: string
  dark?: boolean
  pink?: boolean
}>()
</script>

<template>
  <header
    class="landing-wrap flex max-w-heading flex-col items-start gap-3.5 lg:items-center lg:gap-4 lg:text-center"
  >
    <p class="landing-tag" :class="pink ? 'bg-pink' : 'bg-lime'">
      {{ tag }}
    </p>
    <h2
      class="font-heading text-mobile-heading font-bold tracking-[-0.01em] lg:text-heading"
    >
      <slot />
    </h2>
    <p
      v-if="$slots.description"
      class="text-card lg:text-lead"
      :class="dark ? 'text-night-copy' : 'text-muted'"
    >
      <slot name="description" />
    </p>
  </header>
</template>
