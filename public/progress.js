import {audit} from './audit.js'

const $ = id => document.getElementById(id)
const params = new URLSearchParams(location.search)
const guide = params.has('guide')
const demo = !guide && params.has('demo')
const personal = !guide && !demo
const node = (tag, text='', css='') => {
  const el = document.createElement(tag)
  el.textContent = text
  el.className = css
  return el
}
const paths = {
  math:'M5 4h14M5 20h14M17 4l-8 16M6 9h12',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
  check:'m5 12 5 5L20 6',
  clock:'M12 3a9 9 0 1 0 .01 0M12 7v6l3 2',
  alert:'M12 3a9 9 0 1 0 .01 0M12 7v6m0 4v.1'
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
  const path = document.createElementNS(svg.namespaceURI,'path')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  path.setAttribute('d',paths[name])
  svg.append(path)
  return svg
}
function badge(state) {
  const good = ['Passed','Met'].includes(state)
  const waiting = state==='Awaiting'
  const pill = node('span',state==='Passed'?'Completed':state, 'pill '+(good?'good':waiting?'waiting':'review'))
  pill.prepend(icon(good?'check':waiting?'clock':'alert'))
  return pill
}
function course([code,title,bucket,state,credits]) {
  const card = node('article','','course')
  const top = node('div','','cardtop')
  const subject = /^(22|23)(CS|SC|AD|CI|SD)|^CRTCOD/.test(code)?'code':
    /^(22|23)(CY|PH|BT)/.test(code)?'lab':/^23MT/.test(code)?'math':'book'
  const symbol = node('span','','symbol '+subject)
  symbol.append(icon(subject))
  top.append(symbol,badge(state))
  const name = title && title===title.toUpperCase()
    ? title.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\b(ai|iot|sql|ml|aws|dbms|crt|ii|iii|iv|nptel|erp|java se|html|css|api|ibm|ccna)\b/gi,s=>s.toUpperCase())
    : title
  const bottom = node('div','','meta')
  bottom.append(node('span',code),node('b',credits||state==='Passed'?credits+' cr':'Credits pending'))
  card.append(top,node('h3',name||code),bottom)
  return card
}
function requirement(g,query) {
  const d=node('details'), summary=node('summary')
  const tally=(guide?'':g.done+' / ')+(g.name==='PCC'?'5–7':g.count)
  const line=node('div','','target')
  line.append(node('b',g.name),node('span',tally+(g.count===1?' course':' courses')+(g.credits?' · '+(guide?'':g.earned+' / ')+g.credits+' cr':'')))
  summary.append(line)
  if(!guide) {
    const progress=node('progress')
    progress.max=g.count
    progress.value=Math.min(g.count,g.done)
    progress.setAttribute('aria-label',g.name+' course count')
    summary.append(progress,badge(g.status))
  }
  d.append(summary)
  if(g.note) d.append(node('p',g.note))
  if(g.name.startsWith('OE')) d.append(node('p','Complete one approved elective in this slot in semester 4.1 or 4.2.'))
  if(g.name.startsWith('BSC - SE')) d.append(node('p',g.name.endsWith('3')?'CSE and CSIT only.':'CSE, CSIT and AIDS only.'))
  if(g.matches.length) {
    const cards=node('div','','grid')
    cards.append(...g.matches.map(course))
    d.append(cards)
  }
  if(g.codes.length) {
    const codes=node('div','','codes')
    codes.append(...g.codes.map(code=>node('span',code)))
    d.append(codes)
  }
  d.open=Boolean(query)
  return d
}
function summary(record) {
  const stats=$('stats')
  stats.hidden=false
  if(record.registered>0 && record.obtained!=null) {
    const meter=node('div','','meter')
    const percent=Math.round(100*record.obtained/record.registered)
    const ring=document.createElementNS('http://www.w3.org/2000/svg','svg')
    ring.setAttribute('viewBox','0 0 100 100')
    ring.setAttribute('aria-hidden','true')
    for(const amount of [100,Math.min(100,percent)]) {
      const arc=document.createElementNS(ring.namespaceURI,'circle')
      for(const [k,v] of Object.entries({cx:50,cy:50,r:44,pathLength:100,'stroke-dasharray':amount+' 100'})) arc.setAttribute(k,v)
      ring.append(arc)
    }
    meter.append(ring,node('b',percent+'%'))
    const earned=node('div','','earned')
    const total=node('b',record.obtained)
    total.append(node('span',' / '+record.registered))
    earned.append(total,node('span','Registered credits earned'))
    stats.append(meter,earned)
  }
  for(const [key,label] of [['cgpa','CGPA'],['awaiting','Credits awaiting results']]) {
    if(record[key]==null) continue
    const cell=node('div','','metric')
    cell.append(node('b',record[key]),node('span',label))
    stats.append(cell)
  }
  if(!stats.children.length) stats.hidden=true
}
function dashboard(record,rules) {
  const groups=audit(rules,record)
  const courses=record.courses
  let view=guide?'Requirements':'My courses'
  let filter=guide?'All':'Completed'
  function control(parent,label,active,select,count) {
    const button=node('button',label)
    button.setAttribute('aria-pressed',String(active))
    if(count!==undefined) button.append(node('span',count))
    button.onclick=select
    parent.append(button)
    return button
  }
  function change(next) {
    view=next
    filter='All'
    $('search').value=''
    draw()
    const buttons=$('views').querySelectorAll('button')
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===view)))
  }
  if(!guide) {
    for(const name of ['My courses','Requirements']) control($('views'),name,name===view,()=>change(name))
  } else $('views').replaceWith(node('h2','Course categories'))
  function draw() {
    const q=$('search').value.trim().toLowerCase()
    const cards=view==='My courses'
    const source=cards?courses:groups
    const state=item=>cards?item[3]:item.status
    const tests=cards?{
      Completed:c=>state(c)==='Passed',
      Awaiting:c=>state(c)==='Awaiting',
      'Needs attention':c=>!['Passed','Awaiting'].includes(state(c))
    }:{
      Met:g=>state(g)==='Met',
      Awaiting:g=>state(g)==='Awaiting',
      'Needs attention':g=>!['Met','Optional'].includes(state(g))
    }
    tests.All=()=>true
    const filters=$('filters')
    filters.replaceChildren()
    if(!guide) for(const [key,test] of Object.entries(tests)) {
      control(filters,key,filter===key,()=>{
        filter=key
        draw()
        filters.querySelector('[aria-pressed=true]').focus({preventScroll:true})
      },source.filter(test).length)
    }
    const list=$('list')
    list.className=cards?'grid':'groups'
    list.replaceChildren()
    const matches=source.filter(item=>(cards?item:[item.name,item.note,...item.codes,...item.matches.flat()]).join(' ').toLowerCase().includes(q))
    const entries=matches.filter(tests[filter])
    $('count').textContent=entries.length+' results'
    for(const item of entries) list.append(cards?course(item):requirement(item,q))
    if(!entries.length) {
      const empty=node('div','','empty')
      empty.append(node('h3',q?'No matches in this view':'No items in this view'))
      control(empty,'Show all',false,()=>change(view))
      list.append(empty)
    }
  }
  $('search').oninput=draw
  $('panel').hidden=false
  draw()
}
function sample() {
  return {branch:'CSE',cgpa:8.72,obtained:22,registered:30,awaiting:4,courses:[
    ['23CS2103A','Data Structures and Algorithms','PCC','Passed',4],
    ['23MT1001','Engineering Mathematics','BSC','Passed',4],
    ['23CY1001','Engineering Chemistry','Basic Sciences','Passed',4],
    ['23UC1101','Communication Skills','HAS','Passed',2],
    ['23CS2205R','Operating Systems','PCC','Passed',4],
    ['22PH4102','Applied Physics','Basic Sciences','Passed',4],
    ['23CS3201','Computer Science Elective','Basic Sciences','Awaiting',0],
    ['23MB0001','Basics of Marketing for Engineers','ME','Review',4]
  ]}
}
async function start() {
  const rules=await (await fetch('/rules.json')).json()
  let record={courses:[]}
  if(!personal) {
    $('pool').href='/api/login'
    $('pool').textContent='Sign in with Microsoft'
    if(guide) {
      $('title').textContent='Exit requirements'
      $('message').textContent='Select a category to see course codes and branch conditions.'
    } else {
      record=sample()
      if(params.has("compact")) document.body.classList.add("compact")
      $('branch').textContent='Y23 / SAMPLE DASHBOARD'
      $('message').textContent='Fictional example. Sign in to view your own courses.'
    }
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
    $('message').textContent=record.partial?'Partial record. Check missing courses in ERP.':''
  }
  $('pool').hidden=false
  if(!guide) summary(record)
  dashboard(record,rules)
}
start().catch(()=>{$('message').textContent='Unable to load your guide. Refresh to try again.'})
window.addEventListener('pagehide',()=>{if(personal) document.body.replaceChildren()})
window.addEventListener('pageshow',e=>{if(e.persisted&&personal) location.reload()})
