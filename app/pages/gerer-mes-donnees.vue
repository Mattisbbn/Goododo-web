<template>
  <LegalPage
    title="Gérer mes données"
    intro="Tes données, tes règles. Dis-nous ce que tu veux, on s'en occupe sous 1 mois (souvent bien avant)."
  >
    <section class="space-y-2.5">
      <h2
        class="font-heading text-card-title font-bold lg:text-desktop-card-title"
      >
        Ce que tu peux faire
      </h2>
      <ul class="list-inside list-disc space-y-2.5">
        <li>
          Te désinscrire : on supprime ton e-mail, tu ne reçois plus rien.
        </li>
        <li>Voir tes données : on t'envoie tout ce qu'on a sur toi.</li>
        <li>Corriger ton e-mail.</li>
      </ul>
    </section>
    <LegalDataRequest />
    <section class="space-y-2.5">
      <h2
        class="font-heading text-card-title font-bold lg:text-desktop-card-title"
      >
        Et après ?
      </h2>
      <p>
        Ton logiciel de messagerie prépare un e-mail. Envoie-le pour transmettre
        ta demande à l’équipe Goododo. Tu peux aussi écrire à
        <a href="mailto:dorian.raveneau@my-digital-school.org"
          >dorian.raveneau@my-digital-school.org</a
        >.
      </p>
      <p>
        Pas de réponse ou pas satisfait·e ? Tu peux saisir la CNIL sur
        <a href="https://www.cnil.fr/">cnil.fr</a>.
      </p>
    </section>
  </LegalPage>
</template>
