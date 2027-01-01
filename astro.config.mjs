import {defineConfig} from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from 'tailwindcss'

export default defineConfig({
  integrations:[react()],
  output:'static',
  build:{format:'file',inlineStylesheets:'never'},
  vite:{css:{postcss:{plugins:[tailwindcss({content:['./src/**/*.{astro,jsx}']})]}}}
})
