import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // Separate pages: an unknown address is a 404, not the home page.
  appType: 'mpa',
  plugins: [react()],
  build: {
    rolldownOptions: {
      // One HTML file per page, so each has its own title and description.
      input: {
        home: page('./index.html'),
        courses: page('./courses/index.html'),
        about: page('./about/index.html'),
        admission: page('./admission/index.html'),
        contact: page('./contact/index.html'),
      },
    },
  },
})
