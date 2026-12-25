import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pageInfo, projectPages } from './src/data/pages'

function metadata(path: string, origin: string) {
  const { title, meta } = pageInfo(path, origin)
  const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  return [
    `<title>${escape(title)}</title>`,
    ...Object.entries(meta).map(([key, value]) =>
      `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}" />`),
  ].join('\n    ')
}

// Give link previews a page-specific head even when the crawler cannot execute JS.
function staticHeads(origin: string): Plugin {
  const marker = '<!--page-meta-->'
  return {
    name: 'portfolio-heads',
    enforce: 'post',
    transformIndexHtml(html, context) {
      if (context.server) return html.replace(marker, () => metadata('/', origin))
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset' || typeof index.source !== 'string' || !index.source.includes(marker))
        this.error('Missing page metadata marker in index.html')
      const template = index.source
      const render = (path: string) => template.replace(marker, () => metadata(path, origin))
      index.source = render('/')
      for (const { path } of projectPages)
        this.emitFile({ type: 'asset', fileName: path.slice(1) + '.html', source: render(path) })
    },
  }
}

export default defineConfig(({ mode }) => {
  const url = loadEnv(mode, '.').VITE_SITE_URL
  return { plugins: [react(), tailwindcss(), staticHeads(url ? new URL(url).origin : '')] }
})
