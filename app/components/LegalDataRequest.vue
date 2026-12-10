<script setup lang="ts">
const contact = 'dorian.raveneau@my-digital-school.org'
const actions = [
  'Me désinscrire et tout supprimer',
  'Recevoir une copie de mes données',
  'Corriger mon e-mail',
] as const
const email = ref('')
const action = ref<string>(actions[0])

function prepareRequest() {
  const subject = encodeURIComponent(`Goododo – ${action.value}`)
  const body = encodeURIComponent(
    `Bonjour,\n\nJe souhaite : ${action.value.toLowerCase()}.\nMon adresse d’inscription : ${email.value.trim()}\n\nMerci.`,
  )
  window.location.href = `mailto:${contact}?subject=${subject}&body=${body}`
}
</script>

<template>
  <form
    class="flex flex-col items-start gap-5 rounded-card-wide bg-canvas p-5 sm:p-8"
    aria-labelledby="data-request-heading"
    @submit.prevent="prepareRequest"
  >
    <h2
      id="data-request-heading"
      class="font-heading text-card-title font-bold lg:text-desktop-card-title"
    >
      Faire une demande
    </h2>
    <label class="flex w-full flex-col gap-2 font-bold">
      Ton e-mail (obligatoire)
      <input
        v-model="email"
        type="email"
        autocomplete="email"
        required
        maxlength="254"
        placeholder="ton@email.fr"
        class="h-14 w-full rounded-full border-2 border-ink bg-paper px-6 text-detail font-normal"
      />
    </label>
    <fieldset class="flex w-full flex-col gap-3">
      <legend class="mb-3 font-bold">Ce que tu veux faire (obligatoire)</legend>
      <label
        v-for="option in actions"
        :key="option"
        class="flex items-start gap-3"
      >
        <input
          v-model="action"
          type="radio"
          name="request"
          :value="option"
          required
          class="request-radio mt-px size-[22px] shrink-0 appearance-none rounded-full border-2 border-ink bg-paper focus-visible:outline-2 focus-visible:outline-offset-2"
        />
        {{ option }}
      </label>
    </fieldset>
    <LandingButton type="submit" class="w-full sm:w-auto">
      Préparer mon e-mail
    </LandingButton>
    <p class="text-caption text-muted lg:text-note">
      On utilise ton e-mail uniquement pour traiter ta demande.
    </p>
  </form>
</template>

<style scoped>
.request-radio:checked {
  border-color: transparent;
  background: url('/legal/radio-selected.svg') center no-repeat border-box;
}

@media (forced-colors: active) {
  .request-radio {
    appearance: auto;
  }
}
</style>
