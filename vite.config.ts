import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// Stock photos are marked `sample: true` in src/data.ts and must be replaced with real photos of
// Apex before launch. Every production build says how many are left.
function samplePhotoCheck(): Plugin {
  return {
    name: 'sample-photo-check',
    apply: 'build',
    buildStart() {
      const data = readFileSync(page('./src/data.ts'), 'utf8')
      const left = data
        .split('\n')
        .filter((line) => line.includes('sample: true') && !line.trim().startsWith('//')).length
      if (left > 0)
        this.warn(
          `${left} sample stock photos are still in src/data.ts. Replace them with real photos of Apex before the site goes live.`,
        )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // Separate pages: an unknown address is a 404, not the home page.
  appType: 'mpa',
  plugins: [react(), samplePhotoCheck()],
  build: {
    rolldownOptions: {
      // One HTML file per page, so each has its own title and description.
      input: {
        home: page('./index.html'),
        courses: page('./courses/index.html'),
        about: page('./about/index.html'),
        admission: page('./admission/index.html'),
        contact: page('./contact/index.html'),
        gallery: page('./gallery/index.html'),
      },
    },
  },
})
