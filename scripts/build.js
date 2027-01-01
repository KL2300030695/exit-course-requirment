import {build} from 'esbuild'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {writeFileSync, mkdirSync, rmSync} from 'node:fs'

const out = 'public/assets'
rmSync(out,{recursive:true,force:true})
mkdirSync(out,{recursive:true})
const result = await build({
  entryPoints:['src/main.jsx'], bundle:true, minify:true, jsx:'automatic',
  target:'es2020', write:false, format:'esm', define:{'process.env.NODE_ENV':'"production"'}
})
const css = execFileSync('tailwindcss',['--content','./src/**/*.jsx','-i','src/theme.css','--minify'])
function asset(bytes, suffix) {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16)
  const url = '/assets/app-' + hash + '.' + suffix
  writeFileSync('public'+url,bytes)
  return url
}
const jsUrl=asset(result.outputFiles[0].contents,'js')
const cssUrl=asset(css,'css')
for(const page of ['index','progress']) {
  writeFileSync('public/'+page+'.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>HTR · Exit requirements</title>
<link rel="stylesheet" href="${cssUrl}"><script type="module" src="${jsUrl}"></script></head>
<body><div id="root"></div><noscript>Enable JavaScript to open the HTR portal.</noscript></body></html>`)
}
