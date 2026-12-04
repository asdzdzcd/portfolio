// After `vite build`, give each client-side route its own index.html so a direct
// visit or refresh works even before the Amplify rewrite rule is added.
// 404.html lets unknown paths show the app's own "Nothing deployed here" page.
import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['work/smart-roster']
for (const r of routes) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
console.log(`postbuild: wrote ${routes.length} route page(s) + 404.html`)
