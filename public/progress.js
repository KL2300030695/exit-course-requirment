import {audit} from './audit.js'
const $ = id=>document.getElementById(id)
const guide=new URLSearchParams(location.search).has('guide')
const node=(tag,value,css)=>{
  const el=document.createElement(tag)
  el.textContent=value
  if(css) el.className=css
  return el
}
const row=([code,title,,state,credits])=>node('p',
  [code,title,state,credits?credits+' cr':''].filter(Boolean).join(' · '),'course')

function render(rules,record) {
  const groups=audit(rules,record)
  const q=$('search').value.trim().toLowerCase()
  const filter=$('filter').value
  const matches=text=>text.toLowerCase().includes(q)
  const list=$('list')
  list.replaceChildren()
  if(filter==='Course history') {
    for(const c of record.courses) if(matches(c.join(' '))) list.append(row(c))
  } else for(const g of groups) {
    if(filter==='Needs attention'?['Met','Optional'].includes(g.status):
      filter!=='All categories'&&g.status!==filter) continue
    if(!matches([g.name,g.note,...g.codes,...g.matches.flat()].join(' '))) continue
    const d=node('details',''),s=node('summary','')
    const tally=(guide?'':g.done+' / ')+(g.name==='PCC'?'5–7':g.count)
    s.append(node('b',g.name),node('span',tally+(g.count===1?' course':' courses')+(g.credits?' · '+(guide?'':g.earned+' / ')+g.credits+' cr':'')))
    if(!guide) s.append(node('strong',g.status,g.status==='Met'?'met':''))
    d.append(s)
    if(g.note) d.append(node('p',g.note))
    if(g.name.startsWith('OE')) d.append(node('p','Complete one approved elective in this slot in semester 4.1 or 4.2.'))
    if(g.name.startsWith('BSC - SE')) d.append(node('p',g.name.endsWith('3')?'CSE and CSIT only.':'CSE, CSIT and AIDS only.'))
    for(const c of g.matches) d.append(row(c))
    if(g.codes.length) d.append(node('p','Listed codes · '+g.codes.join(', '),'hint'))
    if(q) d.open=true
    list.append(d)
  }
  if(!list.children.length) list.append(node('p','No matches. Try another filter or course code.'))
}
async function start(){
  const rules=await (await fetch('/rules.json')).json()
  let record={courses:[]}
  if(guide) {
    $('title').textContent='Exit requirements'
    $('message').textContent='Y23 course guide. Expand a category for listed codes and branch conditions.'
    $('filter').hidden=true
    $('pool').href='/api/login'
    $('pool').textContent='Sign in with Microsoft'
  } else {
    const r=await fetch('/api/progress',{cache:'no-store'})
    if(r.status===401) return location.replace('/')
    if(r.status===403) return location.replace('/dashboard.html')
    document.querySelector('form').hidden=false
    $('pool').hidden=false
    if(!r.ok) {
      $('message').textContent=r.status===404?'No Y23 record found. Contact your coordinator.':'Records are temporarily unavailable. Try again later.'
      return
    }
    record=await r.json()
    $('branch').textContent='Y23 / '+(record.branch||'HTR')
    for(const [key,label] of Object.entries({cgpa:'CGPA',obtained:'Credits earned',registered:'Registered credits',awaiting:'Credits awaiting results'})){
      if(record[key]==null) continue
      const box=node('div','')
      box.append(node('b',record[key]),node('span',label))
      $('stats').append(box)
    }
    $('message').textContent=record.partial?'Partial registration record. Check missing courses in ERP.':
      'CGPA workbook snapshot. Open means no complete match in the listed codes. Check equivalent courses and pending results in ERP before registering.'
  }
  $('pool').hidden=false
  $('panel').hidden=false
  $('search').oninput=$('filter').onchange=()=>render(rules,record)
  render(rules,record)
}
start().catch(()=>{$('message').textContent='Unable to load your guide. Refresh to try again.'})
window.addEventListener('pagehide',()=>{if(!guide) document.body.replaceChildren()})
window.addEventListener('pageshow',e=>{if(e.persisted&&!guide) location.reload()})
