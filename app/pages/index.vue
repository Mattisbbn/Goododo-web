<script setup lang="ts">
import { useLandingScroll } from '~/composables/useLandingScroll'

const heroTitle = 'Horaires décalés ? Ton sommeil a enfin son appli.'

useSeoMeta({
  title: 'Appli sommeil horaires décalés et parents | Goododo',
  description:
    'Gardes de nuit, bébé qui se réveille, tête qui tourne ? Goododo te dit quand dormir, faire la sieste et te lever. Gratuit, sans pub. Réserve ta place.',
  ogTitle: heroTitle,
  ogDescription:
    "L'appli sommeil gratuite pour les horaires décalés et les parents. Liste d'attente ouverte.",
})

const premiumOpen = ref(false)
const quizOpen = ref(false)
const scrollToSection = useLandingScroll()
const checkedSituations = ref<string[]>([])
const openQuestions = ref([true])
const strikeWord = ref<HTMLElement>()
let strikeFrame = 0

function updateStrike() {
  const word = strikeWord.value
  if (!word) return

  const viewportHeight = window.innerHeight
  const desktop = window.innerWidth >= 1280
  const start = desktop ? 0.81 : 0.88
  const drawDistance = desktop ? 0.34 : 0.28
  const entryDistance =
    viewportHeight * start - word.getBoundingClientRect().top
  const progress = Math.min(
    1,
    Math.max(0, entryDistance / (viewportHeight * drawDistance)),
  )
  word.style.setProperty('--strike-remainder', `${(1 - progress) * 100}%`)
}

function scheduleStrikeUpdate() {
  if (strikeFrame) return

  strikeFrame = window.requestAnimationFrame(() => {
    strikeFrame = 0
    updateStrike()
  })
}

onMounted(() => {
  updateStrike()
  window.addEventListener('scroll', scheduleStrikeUpdate, { passive: true })
  window.addEventListener('resize', scheduleStrikeUpdate)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleStrikeUpdate)
  window.removeEventListener('resize', scheduleStrikeUpdate)
  window.cancelAnimationFrame(strikeFrame)
})

const situations = [
  'Tu as déjà dîné à 4 h du matin, en blouse.',
  "Ton bébé a son propre planning. Il ne te l'a jamais envoyé.",
  'Tu fais des siestes de 2 h et tu te réveilles encore plus KO.',
  "À 23 h, ton cerveau lance sa playlist « Tout ce que j'ai oublié ».",
  "Une semaine du matin, une d'aprem : ton réveil ne sait plus où il habite.",
  'Tu as testé la tisane. Et la tisane. Et encore la tisane.',
]
const situationColors = [
  'bg-paper',
  'bg-pink',
  'bg-lime',
  'bg-pink',
  'bg-paper',
  'bg-lime',
]

const statistics = [
  {
    value: '1 sur 3',
    description:
      "des adultes de 18 à 79 ans se plaignent d'insomnie : mal à s'endormir ou réveils la nuit (33,1 %).",
    source: 'Santé publique France, 2024',
    href: 'https://www.santepubliquefrance.fr/sommeil/donnees',
  },
  {
    value: '52 %',
    description:
      'des personnes interrogées ont du mal à dormir au moins 3 nuits par semaine.',
    source: 'Questionnaire Goododo, 33/64',
  },
  {
    value: '55 %',
    description: "vivent ces nuits difficiles depuis plus d'un an.",
    source: 'Questionnaire Goododo, 35/64',
  },
]

const timeline = [
  {
    time: '7 h 02',
    title: 'Le journal express',
    description: "Ta nuit, en 10 secondes chrono. Un emoji, et c'est noté.",
    image: 'landing-journee-07h02-journal.webp',
    imageAlt:
      'Journal Goododo demandant comment était la nuit, avec cinq réponses illustrées.',
  },
  {
    time: '14 h 30',
    title: 'La sieste qui sauve',
    description:
      '20 minutes, pas une de plus. On te réveille avant que ce soit le drame.',
    image: 'landing-journee-14h30-sieste.webp',
    imageAlt: 'Minuteur Goododo pour une sieste de 20 minutes.',
  },
  {
    time: '18 h 00',
    title: 'La garde de nuit',
    description:
      'Ce soir tu travailles ? Voilà ton plan pour tenir, et pour récupérer demain.',
    image: 'landing-journee-18h00-garde-de-nuit.webp',
    imageAlt:
      'Plan Goododo pour la garde de nuit, avec les horaires de sieste, de café et de coucher.',
  },
  {
    time: '21 h 45',
    title: 'Le rappel doux',
    description: 'Ta fenêtre de sommeil commence dans 30 min. Pyjama ?',
    image: 'landing-journee-21h45-rappel.webp',
    imageAlt: 'Notification Goododo affichée sur l’écran verrouillé à 21 h 45.',
  },
]

const profiles = [
  {
    title: 'La reine des micro-nuits',
    description: 'Tu dors par petits bouts. On recolle les morceaux.',
    image: 'profil-micro-nuits.webp',
    style: 'rotate-1 bg-lime xl:rotate-2',
  },
  {
    title: 'Le pro de la sieste',
    description: '20 minutes chrono, où tu veux, quand tu veux.',
    image: 'profil-sieste.webp',
    style: '-rotate-1 bg-pink xl:-rotate-[1.8deg]',
  },
  {
    title: 'Le couche-tard malgré lui',
    description: "Ton corps veut veiller. Ton réveil n'est pas d'accord.",
    image: 'profil-couche-tard.webp',
    style: 'rotate-1 bg-pink xl:rotate-[1.4deg]',
    order: 'xl:order-1',
  },
  {
    title: 'Le parent zombie',
    description: 'Tu dors quand bébé dort. En théorie.',
    image: 'profil-parent-zombie.webp',
    style: '-rotate-1 bg-lime xl:-rotate-[2.2deg]',
  },
]

const promises = [
  'Te mettre une note sur 100 parce que tu as mal dormi.',
  "Te faire culpabiliser d'avoir oublié de noter ta nuit. Rien ne repart à zéro.",
  'Te répéter de dormir 8 h. On y avait pensé.',
  'Afficher de la pub ou revendre tes données. Jamais.',
]

// La maquette réserve la publication des citations à l'accord des personnes interrogées.
const interviewPreview = import.meta.dev
  ? [
      {
        quote: '« 1 h de sommeil avant de travailler le matin. »',
        attribution: 'Travail en roulements',
      },
      {
        quote:
          "« À la veille d'un examen je me réveillais toutes les heures. »",
        attribution: 'Étudiant·e en alternance',
      },
      {
        quote: '« Réveil toutes les 30 minutes. »',
        attribution: 'Salarié·e de jour',
      },
    ]
  : []

const offers = [
  {
    title: 'Le kit de survie',
    price: '0 €',
    period: 'pour toujours',
    features: [
      'Journal express en 10 secondes',
      'Ton profil de dormeur',
      'Heures de coucher et de lever suggérées',
      'Le conseil du jour',
    ],
    action: 'Réserver ma place',
    note: 'Sans carte bancaire. Sans pub.',
  },
  {
    title: 'Le kit nuits compliquées',
    tag: 'Pour les gardes et les roulements',
    price: '4,99 €',
    period: '/ mois',
    yearlyPrice: 'ou 29,99 € / an',
    features: [
      'Tout le kit de survie',
      'Planning avancé (gardes, roulements)',
      'Transition nuit → jour',
      "Ce qui t'aide vraiment, d'après tes nuits",
    ],
    action: 'Je veux le planning avancé',
  },
]

const questions = [
  {
    question: "Goododo, c'est une appli médicale ?",
    answer:
      "Non. Goododo est une appli de bien-être : elle t'aide à organiser ton sommeil autour de tes horaires, avec des conseils simples. Elle ne pose aucun diagnostic et ne remplace pas un médecin. Si ton sommeil t'inquiète, parles-en à un professionnel de santé.",
  },
  {
    question: "Et si j'oublie de noter ma nuit ?",
    answer:
      "Rien ne se passe, et surtout rien ne repart à zéro. Il n'y a pas de série à tenir ni de rappel culpabilisant. Tu notes quand tu peux, en 10 secondes, et Goododo fait avec ce que tu lui donnes.",
  },
  {
    question: 'Ça marche avec un bébé qui ne fait pas ses nuits ?',
    answer:
      "Oui, c'est même pour ça qu'on l'a pensée. Chaque morceau de sommeil compte, même 40 minutes entre deux biberons. Tu notes les réveils d'une main, sans allumer la lumière, et Goododo te suggère le meilleur moment pour récupérer.",
  },
  {
    question: 'Mes données de sommeil, elles vont où ?',
    answer:
      "Elles restent les tiennes. Tu donnes ton accord avant tout partage, rien n'est revendu, et tu peux effacer ton compte et toutes tes données depuis l'appli.",
  },
  {
    question: "Combien coûte l'appli, au final ?",
    answer:
      "L'essentiel est gratuit, pour toujours, et sans pub. Le premium, pour les plannings compliqués, coûtera 3,99 € par mois ou 29,99 € par an. Tu pourras revenir au gratuit quand tu veux sans perdre ton historique.",
  },
  {
    question: 'Comment mieux dormir après une garde de nuit ?',
    answer:
      "Après une garde, l'INRS conseille de garder un rituel de coucher et de dormir dans une chambre calme et bien occultée. Goododo t'aide à organiser ton sommeil autour de tes gardes.",
    source: {
      label: 'Conseils de l’INRS sur le travail de nuit',
      href: 'https://www.inrs.fr/risques/travail-horaires-atypiques/foire-aux-questions.html',
    },
  },
  {
    question: "Quand sort l'appli ?",
    answer:
      "Goododo arrive d'abord sur Android, en 2027. En t'inscrivant sur la liste d'attente, tu fais partie des premières personnes à la tester. On te prévient par e-mail le jour de la sortie.",
  },
  {
    question: 'Et sur iPhone ?',
    answer:
      'Pas tout de suite : on commence par Android. La version iPhone viendra ensuite. Inscris-toi quand même : on te préviendra.',
  },
]

useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', name: 'Goododo' },
          {
            '@type': 'SoftwareApplication',
            name: 'Goododo',
            operatingSystem: 'Android',
            applicationCategory: 'HealthApplication',
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
          },
          {
            '@type': 'FAQPage',
            mainEntity: questions.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <div
    id="haut"
    data-landing-section="haut"
    tabindex="-1"
    class="bg-paper font-sans text-ink [font-optical-sizing:none]"
  >
    <a
      href="#contenu"
      class="landing-focus sr-only rounded-full bg-night px-5 py-3 text-detail font-bold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
    >
      Aller au contenu
    </a>
    <LandingHeader />

    <main id="contenu" tabindex="-1">
      <section
        class="relative overflow-clip rounded-t-mobile-section bg-night pt-10 pb-mobile-section text-paper lg:rounded-t-section xl:py-section"
      >
        <div
          class="landing-wrap flex flex-col items-center gap-mobile-section-gap xl:flex-row xl:gap-14"
        >
          <div
            class="flex w-full min-w-0 flex-col items-start gap-4.5 xl:flex-1 xl:gap-5.5"
          >
            <p class="landing-tag bg-pink max-lg:tracking-[0.06em]">
              BIENTÔT SUR ANDROID · LISTE D'ATTENTE OUVERTE
            </p>
            <h1
              class="font-heading text-mobile-display font-bold tracking-[-0.01em] sm:text-5xl/tight xl:tracking-display figma:text-hero"
            >
              Horaires décalés ?<br />
              Ton sommeil a
              <span class="max-sm:inline-block"
                ><span class="text-lime">enfin son appli</span>.</span
              >
            </h1>
            <p class="text-card text-night-copy xl:text-lead">
              Gardes de nuit, roulements, bébé qui se réveille… Goododo te dit
              quand dormir, faire la sieste et te lever. Avec ta vie, pas contre
              elle.
            </p>
            <LandingWaitlist hero />
          </div>
          <LandingHeroVisual />
        </div>
        <picture
          class="pointer-events-none absolute top-4.5 right-6 xl:top-15 xl:right-[max(24px,calc((100%-1440px)/2+66px))]"
        >
          <source
            media="(min-width: 80rem)"
            srcset="/landing/finale-desktop-etoile.svg"
            width="44"
            height="44"
          />
          <img
            src="/landing/finale-mobile-etoile.svg"
            alt=""
            width="26"
            height="26"
          />
        </picture>
      </section>

      <section
        id="situations"
        data-landing-section="situations"
        tabindex="-1"
        class="landing-section rounded-t-mobile-section bg-canvas lg:rounded-t-section"
      >
        <LandingHeading tag="ÇA TE PARLE ?" pink>
          Si tu coches au moins une case, tu es au bon endroit.
          <template #description>
            Travail de nuit, roulements, réveils de bébé ou pensées qui tournent
            : on ne juge personne. Promis.
          </template>
        </LandingHeading>
        <ul
          class="landing-wrap grid gap-x-7 gap-y-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-section-gap"
        >
          <li
            v-for="(situation, index) in situations"
            :key="situation"
            class="situation-card py-0.75 lg:py-[4.975px]"
          >
            <label
              class="tilt-card flex cursor-pointer items-center gap-3 rounded-card border-2 border-ink p-5 text-strong font-bold shadow-card lg:gap-3.5 lg:rounded-card-wide lg:p-7 lg:text-card"
              :class="[
                situationColors[index],
                index % 2 === 0
                  ? 'rotate-1 lg:rotate-[1.5deg]'
                  : '-rotate-1 lg:-rotate-[1.5deg]',
              ]"
            >
              <input
                v-model="checkedSituations"
                type="checkbox"
                :value="situation"
                class="landing-focus grid size-6 shrink-0 appearance-none place-content-center rounded-icon border-2 border-ink bg-paper checked:bg-ink checked:after:text-paper checked:after:content-['✓']"
              />
              <span>{{ situation }}</span>
            </label>
          </li>
        </ul>

        <div
          v-if="checkedSituations.length"
          class="landing-wrap flex flex-wrap items-center justify-between gap-4 rounded-card bg-paper p-5"
        >
          <p role="status" class="text-strong font-bold">
            {{
              checkedSituations.length === 1
                ? "Une case, c'est déjà une nuit de trop. Goododo est fait pour ça."
                : checkedSituations.length >= 3
                  ? `${checkedSituations.length} cases ? Tu mérites mieux que la tisane.`
                  : 'Deux cases cochées.'
            }}
          </p>
          <LandingButton
            v-if="checkedSituations.length >= 3"
            href="#inscription"
            >Réserver ma place au chaud</LandingButton
          >
        </div>

        <div
          class="landing-wrap grid items-center gap-3 sm:grid-cols-3 lg:grid-cols-[minmax(160px,260px)_repeat(3,minmax(0,1fr))] lg:gap-6"
        >
          <h3
            class="font-heading text-card-title font-bold sm:max-lg:col-span-3 lg:text-3xl/normal"
          >
            Et tu n'es pas seul·e.
          </h3>
          <div
            v-for="statistic in statistics"
            :key="statistic.value"
            class="flex flex-col gap-3 rounded-card border border-divider bg-paper p-5 lg:rounded-card-wide lg:p-7"
          >
            <p
              class="font-heading text-4xl/none font-bold tracking-display lg:text-heading"
            >
              {{ statistic.value }}
            </p>
            <p class="text-detail text-muted">
              {{ statistic.description }}
            </p>
            <p class="text-caption text-muted">
              Source :
              <a
                v-if="statistic.href"
                :href="statistic.href"
                class="underline"
                >{{ statistic.source }}</a
              >
              <span v-else>{{ statistic.source }}</span>
            </p>
          </div>
        </div>
      </section>

      <section
        id="journee"
        data-landing-section="journee"
        tabindex="-1"
        class="landing-section"
      >
        <LandingHeading tag="UNE JOURNÉE AVEC GOODODO">
          Pas de programme de 21 jours. Juste le bon conseil sommeil au bon
          moment.
        </LandingHeading>
        <ol
          class="landing-wrap grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-6"
        >
          <li
            v-for="step in timeline"
            :key="step.time"
            class="grid grid-cols-[clamp(64px,21.54vw,84px)_minmax(0,1fr)] items-start gap-3 xl:grid-cols-1 xl:content-start xl:gap-3.5"
          >
            <p class="font-heading text-card-title font-bold xl:text-time">
              {{ step.time }}
            </p>
            <div class="flex flex-col gap-2 xl:gap-3.5">
              <h3 class="text-strong font-bold xl:text-card">
                {{ step.title }}
              </h3>
              <p
                class="rounded-card-wide rounded-bl-check bg-pink px-[19.5px] py-[15.5px] text-detail ring-[1.5px] ring-ink ring-inset"
              >
                {{ step.description }}
              </p>
              <img
                :src="`/landing/${step.image}`"
                width="564"
                height="441"
                :alt="step.imageAlt"
                loading="lazy"
                decoding="async"
                class="hidden h-auto w-full rounded-card xl:block"
              />
            </div>
          </li>
        </ol>
        <p
          class="landing-wrap text-note font-medium text-muted italic lg:text-center lg:text-nav"
        >
          La vraie journée d'une soignante en garde de nuit, pas un planning
          idéal.
        </p>
      </section>

      <section
        id="profils"
        data-landing-section="profils"
        tabindex="-1"
        class="landing-section rounded-t-mobile-section bg-canvas lg:rounded-t-section"
      >
        <LandingHeading tag="QUEL DORMEUR ES-TU ?">
          Ici, pas de score. Juste ton profil de dormeur.
          <template #description
            >Tous les sommeils comptent. Même celui pris sur le canapé de la
            salle de pause.</template
          >
        </LandingHeading>
        <ul
          class="landing-wrap grid grid-cols-2 items-start gap-x-3 gap-y-mobile-section-gap xl:grid-cols-4 xl:gap-7"
        >
          <li
            v-for="profile in profiles"
            :key="profile.title"
            class="profile-card min-w-0"
            :class="profile.order"
          >
            <div
              class="tilt-card flex min-w-0 flex-col items-center gap-3 rounded-card border-2 border-ink px-5 py-5 text-center shadow-card max-[23.4375rem]:px-3 xl:gap-3.5 xl:rounded-card-wide xl:p-7"
              :class="profile.style"
            >
              <img
                :src="`/landing/${profile.image}`"
                alt=""
                width="130"
                height="130"
                loading="lazy"
                decoding="async"
                class="aspect-square h-auto w-32.5 max-w-full"
                :class="
                  profile.image === 'profil-micro-nuits.webp'
                    ? '[clip-path:ellipse(48.25%_49.8%)]'
                    : '[clip-path:ellipse(49.8%_49.8%)]'
                "
              />
              <h3
                class="font-heading text-card-title font-bold lg:text-desktop-card-title"
              >
                {{ profile.title }}
              </h3>
              <p class="text-detail">{{ profile.description }}</p>
            </div>
          </li>
        </ul>
        <div
          class="landing-wrap flex flex-col items-center gap-mobile-section-gap lg:gap-2.5"
        >
          <LandingButton
            variant="secondary"
            class="quiz-toggle w-full cursor-pointer gap-2.5 lg:w-auto"
            :aria-expanded="quizOpen"
            :aria-controls="quizOpen ? 'quiz-panel' : undefined"
            data-umami-event="clic quiz profil"
            @click="quizOpen = !quizOpen"
          >
            Découvrir mon profil en 30 secondes
            <span class="quiz-toggle-icon" aria-hidden="true" />
          </LandingButton>
          <p class="text-note text-muted">
            4 questions. Ton profil s'affiche tout de suite, sans e-mail.
          </p>
          <Transition name="quiz">
            <div
              v-if="quizOpen"
              id="quiz-panel"
              class="quiz-panel w-full max-w-waitlist"
            >
              <div class="min-h-0 overflow-hidden rounded-card-wide">
                <LandingQuiz :profiles="profiles" />
              </div>
            </div>
          </Transition>
        </div>
      </section>

      <section class="landing-section">
        <LandingHeading tag="NOS PROMESSES (À L'ENVERS)" pink>
          La nuit
          <s ref="strikeWord" class="scroll-strike text-violet"
            >parfaite<span class="pencil-strike" aria-hidden="true"
          /></s>
          ? On n'y croit pas.
          <template #description
            >Alors voilà ce que Goododo ne fera jamais.</template
          >
        </LandingHeading>
        <ul
          class="landing-wrap grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6"
        >
          <li
            v-for="promise in promises"
            :key="promise"
            class="flex flex-col items-start gap-3 rounded-card bg-canvas p-5 xl:gap-4 xl:rounded-card-wide xl:p-7"
          >
            <span
              class="grid size-10 place-content-center rounded-full bg-surface-dark text-xl/none font-extrabold text-paper xl:text-2xl/none"
              aria-hidden="true"
              >×</span
            >
            <p class="text-strong font-bold xl:text-card">{{ promise }}</p>
          </li>
        </ul>
        <div
          class="landing-wrap max-w-offers rounded-card bg-canvas p-5 lg:p-7 lg:text-center"
        >
          <p class="text-strong font-bold">
            Tes nuits t'appartiennent : tu donnes ton accord avant tout, et tu
            effaces ton compte en un geste.
          </p>
          <p class="mt-2 text-detail text-muted">
            Goododo donne des conseils de bien-être et ne pose aucun diagnostic.
          </p>
        </div>
      </section>

      <section
        class="landing-section rounded-t-mobile-section bg-canvas lg:rounded-t-section"
      >
        <LandingHeading tag="ON A ÉCOUTÉ AVANT DE CODER">
          Leurs nuits, avec leurs mots
          <template #description>
            7 entretiens et 64 réponses à notre questionnaire, en décembre 2026.
          </template>
        </LandingHeading>
        <div
          v-if="interviewPreview.length"
          class="landing-wrap grid gap-4 lg:grid-cols-3 lg:gap-6"
        >
          <figure
            v-for="interview in interviewPreview"
            :key="interview.attribution"
            class="flex flex-col gap-2.5 lg:gap-3.5"
          >
            <blockquote
              class="rounded-card-wide rounded-bl-check bg-paper px-[19.5px] py-[15.5px] text-detail ring-[1.5px] ring-ink ring-inset"
            >
              {{ interview.quote }}
            </blockquote>
            <figcaption class="text-note text-muted">
              {{ interview.attribution }} – Entretien, décembre 2026
            </figcaption>
          </figure>
          <p class="text-note text-muted italic lg:col-span-3 lg:text-center">
            À publier seulement avec l'accord des personnes interviewées.
          </p>
        </div>
      </section>

      <section id="tarifs" class="landing-section">
        <LandingHeading tag="TARIFS" pink>
          Gratuit. Oui, vraiment.
          <template #description
            >L'essentiel de l'appli reste gratuit. Le premium, c'est pour les
            plannings compliqués.</template
          >
        </LandingHeading>
        <div
          class="landing-wrap grid max-w-offers items-start gap-mobile-section-gap md:grid-cols-2 lg:gap-7"
        >
          <article
            v-for="offer in offers"
            :key="offer.title"
            class="flex min-w-0 flex-col gap-3 lg:gap-3.5"
            :class="{ 'max-md:order-first': offer.tag }"
          >
            <div
              class="flex flex-col items-start gap-3 rounded-card p-5 lg:gap-3.5 lg:rounded-card-wide lg:p-7"
              :class="
                offer.tag
                  ? 'rotate-1 border-2 border-ink bg-lime shadow-card lg:rotate-[1.5deg]'
                  : 'border border-divider bg-paper'
              "
            >
              <p
                v-if="offer.tag"
                class="rounded-full bg-surface-dark px-3 py-1.25 text-tag font-bold tracking-tag text-paper"
              >
                {{ offer.tag }}
              </p>
              <h3
                class="font-heading text-card-title font-bold lg:text-desktop-card-title"
              >
                {{ offer.title }}
              </h3>
              <p class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <strong
                  class="font-heading text-4xl/none font-bold tracking-display lg:text-price"
                  >{{ offer.price }}</strong
                >
                <span class="text-detail text-muted">{{ offer.period }}</span>
              </p>
              <p v-if="offer.yearlyPrice" class="text-note text-muted">
                {{ offer.yearlyPrice }}
              </p>
              <p v-if="offer.note" class="text-caption text-muted lg:text-note">
                {{ offer.note }}
              </p>
              <hr
                class="w-full"
                :class="offer.tag ? 'border-ink/25' : 'border-divider'"
              />
              <ul class="flex flex-col gap-3 text-detail lg:gap-3.5">
                <li
                  v-for="feature in offer.features"
                  :key="feature"
                  class="flex gap-2.5"
                >
                  <span aria-hidden="true">✓</span>{{ feature }}
                </li>
              </ul>
            </div>
            <LandingButton
              :variant="offer.tag ? 'dark' : 'secondary'"
              :href="offer.tag ? undefined : '#inscription'"
              class="w-full cursor-pointer"
              :aria-expanded="offer.tag ? premiumOpen : undefined"
              :data-umami-event="
                offer.tag ? 'clic fausse porte premium' : undefined
              "
              @click="
                offer.tag
                  ? (premiumOpen = !premiumOpen)
                  : scrollToSection($event, 'inscription')
              "
            >
              {{ offer.action }}
            </LandingButton>
            <p v-if="offer.tag" class="text-center text-note text-muted">
              Tu reviens au gratuit quand tu veux.
            </p>
            <div
              v-if="offer.tag && premiumOpen"
              class="flex flex-col gap-4 rounded-card bg-canvas p-5"
            >
              <h3
                class="font-heading text-card-title font-bold lg:text-desktop-card-title"
              >
                Le premium arrive avec l'appli.
              </h3>
              <p>
                Laisse ton e-mail : tu seras prévenu·e en premier, et tu le
                testeras avant tout le monde.
              </p>
              <LandingWaitlist source="premium" />
            </div>
          </article>
        </div>
      </section>

      <section
        id="faq"
        data-landing-section="faq"
        tabindex="-1"
        class="landing-section rounded-t-mobile-section bg-canvas lg:rounded-t-section"
      >
        <LandingHeading tag="FAQ"
          >Les questions qu'on se pose à 3 h du matin</LandingHeading
        >
        <ul class="landing-wrap max-w-faq">
          <li
            v-for="({ question, answer, source }, index) in questions"
            :key="question"
            class="border-b border-divider"
          >
            <button
              type="button"
              class="landing-focus group flex w-full cursor-pointer items-center justify-between gap-6 py-5.5 text-left text-strong font-bold lg:text-intro"
              :aria-expanded="!!openQuestions[index]"
              :aria-controls="`faq-answer-${index}`"
              @click="openQuestions[index] = !openQuestions[index]"
            >
              {{ question }}
              <span
                class="faq-icon grid size-9 shrink-0 place-content-center rounded-full border border-ink bg-paper group-aria-expanded:bg-surface-dark group-aria-expanded:text-paper"
                aria-hidden="true"
              />
            </button>
            <div
              :id="`faq-answer-${index}`"
              class="faq-answer"
              :class="{ 'faq-answer-open': openQuestions[index] }"
              :inert="!openQuestions[index]"
            >
              <div class="min-h-0 overflow-hidden">
                <div class="pb-5.5 text-detail text-muted">
                  <p>{{ answer }}</p>
                  <a
                    v-if="source"
                    :href="source.href"
                    class="mt-2 inline-block underline"
                    >{{ source.label }}</a
                  >
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <div class="bg-canvas">
        <section
          id="inscription"
          data-landing-section="inscription"
          tabindex="-1"
          class="relative flex flex-col items-center gap-5 rounded-t-mobile-section bg-night py-mobile-section text-paper lg:gap-6.5 lg:rounded-t-section lg:py-section"
        >
          <LandingHeading tag="LISTE D'ATTENTE" dark>
            Va dormir. On te prévient quand c'est prêt.
            <template #description
              >Laisse ton e-mail : tu seras parmi les premières personnes à
              tester Goododo. Pas de spam.</template
            >
          </LandingHeading>
          <div class="landing-wrap max-w-waitlist">
            <LandingWaitlist final />
          </div>
          <picture
            class="pointer-events-none absolute top-6 right-6 xl:top-30 xl:right-auto xl:left-[max(24px,calc((100%-1440px)/2+200px))]"
          >
            <source
              media="(min-width: 80rem)"
              srcset="/landing/finale-desktop-etoile.svg"
              width="44"
              height="44"
            />
            <img
              src="/landing/finale-mobile-etoile.svg"
              alt=""
              width="26"
              height="26"
            />
          </picture>
        </section>
      </div>
    </main>

    <LandingFooter show-accessibility-status />
  </div>
</template>

<style scoped>
.quiz-toggle-icon {
  width: 0.55rem;
  height: 0.55rem;
  flex: none;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: translateY(-2px) rotate(45deg);
  transition: transform 230ms ease;
}

.quiz-toggle[aria-expanded='true'] .quiz-toggle-icon {
  transform: translateY(2px) rotate(225deg);
}

.quiz-panel {
  display: grid;
  grid-template-rows: 1fr;
}

.quiz-enter-active,
.quiz-leave-active {
  transition:
    grid-template-rows 360ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 230ms ease;
}

.quiz-enter-from,
.quiz-leave-to {
  grid-template-rows: 0fr;
  opacity: 0;
}

.scroll-strike {
  position: relative;
  display: inline-block;
  text-decoration: none;
}

.pencil-strike {
  position: absolute;
  inset-inline: -0.07em;
  top: 50%;
  height: 0.12em;
  background-color: currentColor;
  pointer-events: none;
  transform: translateY(-50%) rotate(-4deg);
  clip-path: inset(0 var(--strike-remainder, 100%) 0 0);
  transition: clip-path 340ms cubic-bezier(0.2, 0.75, 0.35, 1);
}

@media (width >= 80rem) {
  .pencil-strike {
    inset-inline: -0.11em;
  }
}

.tilt-card {
  --hover-lift: -4px;
  --hover-rotation: -4deg;
  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}

.situation-card:nth-child(even) .tilt-card,
.profile-card:nth-child(even) .tilt-card {
  --hover-rotation: 4deg;
}

.situation-card:hover .tilt-card,
.situation-card:focus-within .tilt-card,
.profile-card:hover .tilt-card {
  transform: translateY(var(--hover-lift)) rotate(var(--hover-rotation));
}

.faq-icon {
  transition:
    background-color 240ms ease,
    color 240ms ease;
}

.faq-icon::before,
.faq-icon::after {
  grid-area: 1 / 1;
  width: 0.75rem;
  height: 2px;
  border-radius: 999px;
  background-color: currentColor;
  content: '';
}

.faq-icon::after {
  transform: rotate(90deg);
  transition: transform 320ms ease;
}

[aria-expanded='true'] .faq-icon::after {
  transform: rotate(0);
}

.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 360ms cubic-bezier(0.22, 1, 0.36, 1),
    margin-block-start 360ms cubic-bezier(0.22, 1, 0.36, 1),
    opacity 240ms ease;
}

.faq-answer-open {
  grid-template-rows: 1fr;
  margin-block-start: -0.75rem;
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .tilt-card {
    --hover-lift: 0px;
  }

  .pencil-strike,
  .tilt-card,
  .quiz-toggle-icon,
  .quiz-enter-active,
  .quiz-leave-active,
  .faq-icon,
  .faq-icon::after,
  .faq-answer {
    transition-duration: 140ms;
  }
}
</style>
