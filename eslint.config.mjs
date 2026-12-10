import { createConfigForNuxt } from '@nuxt/eslint-config'
import prettier from 'eslint-config-prettier/flat'

export default createConfigForNuxt(
  {},
  { ignores: ['.nuxt/**', '.output/**'] },
  prettier,
)
