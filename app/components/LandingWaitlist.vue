<script setup lang="ts">
import { isWaitlistEmail, type WaitlistSource } from '#shared/utils/waitlist'

const { $toast } = useNuxtApp()
const props = withDefaults(
  defineProps<{
    hero?: boolean
    final?: boolean
    source?: WaitlistSource
  }>(),
  {
    source: 'landing',
  },
)

const email = ref('')
const consent = ref(false)
const pending = ref(false)
const subscribed = useState('goododo-waitlist-subscribed', () => false)
const completed = ref(false)
const validationMessages = {
  email: "Oups, cet e-mail a l'air incomplet.",
  consent: "Coche la case pour qu'on puisse te prévenir à la sortie.",
}
const error = ref<keyof typeof validationMessages | ''>('')
const manualCopyLink = ref('')
const emailField = ref<HTMLInputElement>()
const consentField = ref<HTMLInputElement>()
const successHeading = ref<HTMLElement>()
const emailId = useId()
const consentId = useId()
const errorId = useId()
const showSuccess = computed(
  () => completed.value || (props.source === 'landing' && subscribed.value),
)

async function submit() {
  if (pending.value) return
  if (!isWaitlistEmail(email.value.trim())) {
    error.value = 'email'
    await nextTick()
    emailField.value?.focus()
    $toast.error(validationMessages.email, { toastId: 'waitlist-email' })
    return
  }
  if (!consent.value) {
    error.value = 'consent'
    await nextTick()
    consentField.value?.focus()
    $toast.error(validationMessages.consent, { toastId: 'waitlist-consent' })
    return
  }

  error.value = ''
  pending.value = true
  try {
    await $fetch('/api/waitlist', {
      method: 'POST',
      body: {
        email: email.value.trim(),
        consent: consent.value,
      },
    })
    completed.value = true
    subscribed.value = true
    email.value = ''
    await nextTick()
    successHeading.value?.focus()
    $toast.success('Tu es sur la liste d’attente !', { role: 'status' })
  } catch {
    $toast.error('L’inscription a échoué. Réessaie dans un instant.', {
      toastId: 'waitlist-server',
    })
  } finally {
    pending.value = false
  }
  if (completed.value) {
    const analytics = window as Window & {
      umami?: { track: (name: string) => void }
    }
    analytics.umami?.track('inscription réussie')
  }
}

async function copyLink() {
  const url = new URL('/', window.location.origin).href
  try {
    await navigator.clipboard.writeText(url)
    manualCopyLink.value = ''
    $toast.success('Lien copié.', { toastId: 'waitlist-copy', role: 'status' })
  } catch {
    manualCopyLink.value = url
    $toast.error('Impossible de copier le lien. Tu peux le copier à la main.', {
      toastId: 'waitlist-copy-error',
    })
  }
}
</script>

<template>
  <div
    v-if="showSuccess"
    class="flex w-full flex-col gap-4 rounded-card-wide bg-night p-5 text-paper sm:p-8"
  >
    <h3
      ref="successHeading"
      tabindex="-1"
      class="font-heading text-card-title font-bold lg:text-desktop-card-title"
    >
      C'est noté, tu es sur la liste.
    </h3>
    <p>
      On t'écrit dès que Goododo arrive sur Android. En attendant : va dormir.
    </p>
    <p>Tu connais quelqu'un qui dort quand il peut ? Envoie-lui le lien.</p>
    <LandingButton @click="copyLink">Copier le lien</LandingButton>
    <p v-if="manualCopyLink" class="text-detail break-all">
      {{ manualCopyLink }}
    </p>
  </div>
  <form
    v-else
    class="flex w-full flex-col"
    :class="{
      'gap-4.5 lg:gap-5.5': hero,
      'gap-3': final,
      'gap-2.5 lg:gap-3.5': !hero && !final,
    }"
    aria-label="Liste d’attente"
    novalidate
    @submit.prevent="submit"
  >
    <div
      class="flex flex-col gap-2.5"
      :class="{ 'lg:flex-row lg:items-end': source === 'landing' }"
    >
      <div class="flex min-w-0 flex-1 flex-col gap-2">
        <label :for="emailId" class="text-strong font-bold lg:text-card">
          Ton e-mail (obligatoire)
        </label>
        <div class="relative">
          <input
            :id="emailId"
            ref="emailField"
            v-model="email"
            type="email"
            autocomplete="email"
            :aria-invalid="error === 'email'"
            :aria-describedby="error === 'email' ? errorId : undefined"
            maxlength="254"
            required
            placeholder="ton@email.fr"
            class="landing-focus h-touch w-full rounded-full border-2 bg-paper py-0 pr-13 pl-6 text-detail text-ink placeholder:text-muted lg:h-touch-desktop lg:text-base"
            :class="error === 'email' ? 'border-error' : 'border-ink'"
            @input="error = ''"
          />
          <span
            v-if="pending"
            aria-hidden="true"
            class="pointer-events-none absolute inset-e-5 top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-ink border-e-transparent motion-safe:animate-spin"
          />
          <span role="status" class="sr-only">
            {{ pending ? 'Inscription en cours…' : '' }}
          </span>
        </div>
      </div>
      <LandingButton
        type="submit"
        class="cursor-pointer"
        :aria-disabled="pending || undefined"
        data-umami-event="clic liste d’attente"
      >
        Réserver ma place au chaud
      </LandingButton>
    </div>
    <p
      v-if="error === 'email'"
      :id="errorId"
      class="text-caption lg:text-note"
      :class="source === 'landing' ? 'text-pink' : 'text-error'"
    >
      {{ validationMessages.email }}
    </p>
    <p v-if="hero" class="text-caption text-night-copy lg:text-note">
      On te prévient par e-mail quand l'appli sort.
      <NuxtLink to="/gerer-mes-donnees" class="landing-focus underline">
        Se désinscrire
      </NuxtLink>
    </p>
    <div
      class="flex items-start gap-2 text-caption lg:text-note"
      :class="source === 'landing' ? 'text-night-copy' : 'text-muted'"
    >
      <input
        :id="consentId"
        ref="consentField"
        v-model="consent"
        type="checkbox"
        required
        :aria-invalid="error === 'consent'"
        :aria-describedby="error === 'consent' ? errorId : undefined"
        class="landing-focus grid size-5 shrink-0 cursor-pointer appearance-none place-content-center rounded-consent border-2 bg-paper checked:bg-ink checked:after:text-paper checked:after:content-['✓']"
        :class="error === 'consent' ? 'border-error' : 'border-ink'"
        @change="error = ''"
      />
      <div>
        <label :for="consentId" class="cursor-pointer">
          J'accepte de recevoir des nouvelles de Goododo (obligatoire). Promis,
          pas à 3 h du matin.
        </label>
        <NuxtLink to="/confidentialite" class="landing-focus underline">
          Politique de confidentialité
        </NuxtLink>
        <p
          v-if="error === 'consent'"
          :id="errorId"
          class="mt-1"
          :class="source === 'landing' ? 'text-pink' : 'text-error'"
        >
          {{ validationMessages.consent }}
        </p>
      </div>
    </div>
  </form>
</template>
