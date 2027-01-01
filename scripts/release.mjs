// Keep the authorized faculty list private on Vercel.
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const {VERCEL_TOKEN, VERCEL_TEAM_ID, VERCEL_PROJECT_ID} = process.env
if (!VERCEL_TOKEN || !VERCEL_TEAM_ID || !VERCEL_PROJECT_ID) throw Error('Missing Vercel settings')
execFileSync('npm',['test'],{stdio:'inherit'})
const files = [
  {
    "file": "api/_admins.js",
    "sha": "9912b27139a6e0bd32cf91ac533cf69e2131e2b5",
    "size": 401
  }
]
for(const file of [
  'api/auth/callback/microsoft-entra-id.js','api/login.js','api/logout.js',
  'api/progress.js','api/session.js','lib/session.js','package.json','scripts/check.js','vercel.json',
  'astro.config.mjs','package-lock.json','src/pages/index.astro','src/pages/progress.astro',
  'src/main.jsx','src/Home.jsx','src/Layout.astro','public/login.js','src/Cards.jsx','src/Dashboard.jsx',
  'src/SubjectArt.jsx','src/subjects.js','src/Icon.jsx','src/sample.js','src/theme.css','public/audit.js','public/rules.json'
]) files.push({file,data:readFileSync(file,'utf8')})
for (const file of ['public/art/campus.webp','public/art/graduation.webp','public/art/subjects.webp']) {
  files.push({file,data:readFileSync(file,'base64'),encoding:'base64'})
}
const response=await fetch('https://api.vercel.com/v13/deployments?teamId='+encodeURIComponent(VERCEL_TEAM_ID),{
  method:'POST',
  headers:{Authorization:'Bearer '+VERCEL_TOKEN,'Content-Type':'application/json'},
  body:JSON.stringify({name:'exit-course-requirment',project:VERCEL_PROJECT_ID,target:'production',files})
})
if(!response.ok) throw Error('Vercel release failed with HTTP '+response.status)
console.log('Deployment submitted', (await response.json()).id)
