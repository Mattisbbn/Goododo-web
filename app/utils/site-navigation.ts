export const navigation = [
  { label: 'Ça te parle ?', section: 'situations' },
  { label: 'Une journée avec', section: 'journee' },
  { label: 'Quel dormeur es-tu ?', section: 'profils' },
  { label: 'FAQ de 3 h du mat', section: 'faq' },
].map((link) => ({ ...link, href: `/#${link.section}` }))

export const legalNavigation = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'CGU', href: '/cgu' },
  { label: 'Gérer mes données', href: '/gerer-mes-donnees' },
  { label: 'Accessibilité', href: '/accessibilite' },
]
