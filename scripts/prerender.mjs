import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  for (const [lang, path] of [['en','dist/index.html'], ['th','dist/th/index.html']]) {
    const page = await readFile(path, 'utf8')
    const content = renderToString(createElement(App, { lang }))
    if (!page.includes('<div id="root"></div>')) throw Error('Missing root in ' + path)
    await writeFile(path, page.replace('<div id="root"></div>', () => '<div id="root">' + content + '</div>'))
  }
} finally {
  await vite.close()
}
