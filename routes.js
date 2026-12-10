/** @type {{ name: string, path: string, component: string, render: 'ssg' | 'ssr' | 'csr' }[]} */
const routes = [
  {
    name: 'home',
    path: '/',
    component: 'app/pages/index.vue',
    render: 'ssg',
  },
  {
    name: 'mentions-legales',
    path: '/mentions-legales',
    component: 'app/pages/mentions-legales.vue',
    render: 'ssg',
  },
  {
    name: 'confidentialite',
    path: '/confidentialite',
    component: 'app/pages/confidentialite.vue',
    render: 'ssg',
  },
  {
    name: 'cgu',
    path: '/cgu',
    component: 'app/pages/cgu.vue',
    render: 'ssg',
  },
  {
    name: 'gerer-mes-donnees',
    path: '/gerer-mes-donnees',
    component: 'app/pages/gerer-mes-donnees.vue',
    render: 'ssg',
  },
  {
    name: 'accessibilite',
    path: '/accessibilite',
    component: 'app/pages/accessibilite.vue',
    render: 'ssg',
  },
]

export default routes
