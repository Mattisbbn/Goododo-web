import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineNuxtConfig } from 'nuxt/config'
import routes from './routes.js'

const renderingRules = {
  ssg: { prerender: true },
  ssr: { ssr: true, prerender: false },
  csr: { ssr: false, prerender: false },
}

const routeNames = new Set<string>()
const routeRules = new Map<
  string,
  (typeof renderingRules)[keyof typeof renderingRules]
>()

const pages = routes.map(({ name, path, component, render }) => {
  if (!name || routeNames.has(name)) {
    throw new Error(`routes.js: nom de route vide ou en double (${name}).`)
  }
  if (!Object.hasOwn(renderingRules, render)) {
    throw new Error(
      `routes.js: mode de rendu inconnu pour ${name} (${render}).`,
    )
  }
  if (
    path !== '/' &&
    !/^(?:\/(?:[a-z0-9_-]+|:[A-Za-z_][A-Za-z0-9_]*))+$/.test(path)
  ) {
    throw new Error(
      `routes.js: chemin incompatible avec les règles Nitro (${path}).`,
    )
  }

  // With Nitro 2, a single wildcard matches exactly one segment.
  const pattern = path.replace(/\/:[A-Za-z_][A-Za-z0-9_]*/g, '/*')
  if (render === 'ssg' && pattern !== path) {
    throw new Error(
      `routes.js: le mode ssg requiert une URL concrète (${path}).`,
    )
  }
  if (routeRules.has(pattern)) {
    throw new Error(
      `routes.js: plusieurs routes produisent la règle Nitro ${pattern}.`,
    )
  }

  const file = fileURLToPath(new URL(component, import.meta.url))
  if (
    !/^app\/(?:[\w-]+\/)*[\w.[\]-]+\.vue$/.test(component) ||
    !existsSync(file)
  ) {
    throw new Error(
      `routes.js: composant Vue introuvable pour ${name} (${component}).`,
    )
  }

  routeNames.add(name)
  routeRules.set(pattern, renderingRules[render])
  return { name, path, file }
})

for (const [pattern, rule] of routeRules) {
  if (!pattern.includes('*')) continue

  const segments = pattern.split('/')
  for (const [otherPattern, otherRule] of routeRules) {
    if (pattern === otherPattern || rule === otherRule) continue

    const otherSegments = otherPattern.split('/')
    const overlap =
      segments.length === otherSegments.length &&
      segments.every(
        (segment, i) =>
          segment === '*' ||
          otherSegments[i] === '*' ||
          segment === otherSegments[i],
      )

    if (
      overlap &&
      (otherPattern.includes('*') ||
        (otherRule === renderingRules.ssg && rule === renderingRules.csr))
    ) {
      throw new Error(
        `routes.js: règles de rendu qui se chevauchent (${pattern}, ${otherPattern}).`,
      )
    }
  }
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-09',
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: ['script.js'].map((filename) => ({
        src: `https://umami.goododo.mattisbabin.fr/${filename}`,
        defer: true,
        'data-website-id': 'ab34f546-5faa-4577-9cda-40feb9da13a0',
      })),
    },
  },
  css: ['vue3-toastify/dist/index.css', '~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
    nodeTsConfig: {
      compilerOptions: { types: ['node'] },
    },
  },
  pages: true,
  router: {
    options: { sensitive: true },
  },
  hooks: {
    'pages:extend'(discoveredPages) {
      discoveredPages.splice(
        0,
        discoveredPages.length,
        ...pages.map((page) => ({ ...page })),
      )
    },
  },
  routeRules: {
    ...Object.fromEntries(routeRules),
    '/landing/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },
  nitro: {
    preset: 'node-server',
  },
})
