import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    template: './src/index.html',
    title: 'RSS React AI Mentoring',
    favicon: './public/favicon.svg',
  },
  server: {
    port: 3000,
    strictPort: true,
  },
})
