<script setup lang="ts">
const props = defineProps<{
  profiles: { title: string; description: string }[]
}>()

const questions = [
  {
    label: 'Quelle est ta situation ?',
    options: [
      'Horaires réguliers',
      'Gardes de nuit ou roulements',
      'Horaires tardifs',
    ],
  },
  { label: 'As-tu un enfant de moins de 3 ans ?', options: ['Non', 'Oui'] },
  {
    label: 'Combien de mauvaises nuits par semaine ?',
    options: ['0 à 2', '3 ou plus'],
  },
  {
    label: 'À quelle fréquence fais-tu des siestes ?',
    options: ['Rarement', 'Régulièrement'],
  },
]
const answers = ref<(number | '')[]>(questions.map(() => ''))
const result = ref<{ title: string; description: string }>()
const resultHeading = ref<HTMLElement>()

async function showResult() {
  const [schedule, child, nights, naps] = answers.value
  const index =
    child === 1
      ? 3
      : schedule === 1
        ? 0
        : schedule === 2
          ? 2
          : naps === 1
            ? 1
            : nights === 1
              ? 0
              : 2
  result.value = props.profiles[index]
  await nextTick()
  resultHeading.value?.focus()
}
</script>

<template>
  <div class="w-full max-w-waitlist rounded-card-wide bg-canvas p-5 sm:p-8">
    <div v-if="result" class="flex flex-col gap-4">
      <h3
        ref="resultHeading"
        tabindex="-1"
        class="font-heading text-card-title font-bold lg:text-desktop-card-title"
      >
        Tu es {{ result.title.toLowerCase() }}.
      </h3>
      <p>{{ result.description }}</p>
      <p>Reçois 3 conseils faits pour ton profil le jour du lancement.</p>
      <LandingWaitlist source="quiz" />
    </div>
    <form v-else class="flex flex-col gap-4" @submit.prevent="showResult">
      <label
        v-for="(question, index) in questions"
        :key="question.label"
        class="flex flex-col gap-2 text-detail font-bold"
      >
        {{ question.label }}
        <select
          v-model="answers[index]"
          required
          class="min-h-11 rounded-card border border-divider bg-paper px-3 font-normal"
        >
          <option value="" disabled>Choisis une réponse</option>
          <option
            v-for="(option, value) in question.options"
            :key="option"
            :value="value"
          >
            {{ option }}
          </option>
        </select>
      </label>
      <LandingButton type="submit">Voir mon profil</LandingButton>
    </form>
  </div>
</template>
