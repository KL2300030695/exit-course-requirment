import {useMemo,useState} from 'react'
import {audit} from '../public/audit.js'
import rules from '../public/rules.json'
import {CourseCards,Requirement} from './Cards'
import {SignIn} from './Home'

function Summary({record}) {
  const {registered,obtained,cgpa,awaiting}=record
  const percent=registered>0 && obtained!=null?Math.round(100*obtained/registered):null
  if(percent===null && cgpa==null && awaiting==null) return null
  return <section aria-label="Academic summary" className="summary-band mt-6 lg:pr-[24%] grid grid-cols-2 items-center gap-5 rounded-3xl p-5 text-sm text-indigo-50 sm:grid-cols-[2fr_1fr_1.3fr] sm:p-7">
    {percent!==null && <div className="col-span-2 flex items-center gap-4 sm:col-span-1">
      <div className="relative grid size-20 shrink-0 place-items-center lg:size-24">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90 fill-none" strokeWidth="8" aria-hidden="true">
          <circle cx="50" cy="50" r="44" className="stroke-white/20"/>
          <circle cx="50" cy="50" r="44" pathLength="100" strokeLinecap="round" strokeDasharray={Math.min(percent,100)+' 100'} className="stroke-amber-300"/>
        </svg>
        <b className="text-xl">{percent}%</b>
      </div>
      <div><strong className="block text-3xl text-white">{obtained}<span className="text-xl font-normal"> / {registered}</span></strong>Registered credits earned</div>
    </div>}
    {[[cgpa,'CGPA'],[awaiting,'Credits awaiting results']].map(([value,label])=>value!=null &&
      <div key={label} className="self-start border-t border-white/25 pt-3 sm:self-center sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
        <b className="block text-3xl text-white">{value}</b>{label}
      </div>)}
  </section>
}

const filters={
  'My courses':{
    Completed:c=>c[3]==='Passed',
    Awaiting:c=>c[3]==='Awaiting',
    'Needs attention':c=>!['Passed','Awaiting'].includes(c[3]),
    All:()=>true
  },
  Requirements:{
    Met:g=>g.status==='Met',
    Awaiting:g=>g.status==='Awaiting',
    'Needs attention':g=>!['Met','Optional'].includes(g.status),
    All:()=>true
  }
}

function Explorer({record,guide,demo}) {
  const groups=useMemo(()=>audit(rules,record),[record])
  const certificates=demo && new URLSearchParams(location.search).has('certificates')
  const [view,setView]=useState(guide||certificates?'Requirements':'My courses')
  const [filter,setFilter]=useState(guide||certificates?'All':'Completed')
  const [query,setQuery]=useState(certificates?'VAC + VAC-L':'')
  const cards=view==='My courses'
  const source=cards?record.courses:groups
  const q=query.trim().toLowerCase()
  const results=source.filter(filters[view][filter]).filter(item=>{
    const fields=cards?item:[item.name,item.note,...item.codes,...item.matches.flat()]
    return fields.join(' ').toLowerCase().includes(q)
  })
  function reset(next) {
    setView(next)
    setFilter('All')
    setQuery('')
  }
  return <section className="mt-7 space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      {guide?<h2 className="text-2xl font-bold">Course categories</h2>:
        <div role="group" aria-label="Dashboard view" className="flex w-full rounded-xl bg-indigo-100/70 p-1 sm:w-auto">
          {Object.keys(filters).map(name=><button key={name} onClick={()=>reset(name)} aria-pressed={view===name}
            className="flex-1 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 aria-pressed:bg-white aria-pressed:text-indigo-700 aria-pressed:shadow-sm sm:px-5">{name}</button>)}
        </div>}
      <label className="relative w-full sm:w-72">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-4 top-3.5 size-5 text-slate-500">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
        </svg>
        <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name or code" aria-label="Search courses"
          className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-3 sm:text-sm"/>
      </label>
    </div>
    {!guide && <div role="group" aria-label="Filter by status" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
      {Object.entries(filters[view]).map(([name,test])=>
        <button key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}
          className="flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-white px-1 py-2 text-[13px] font-semibold text-slate-600 hover:border-indigo-500 aria-pressed:bg-indigo-700 aria-pressed:text-white sm:gap-2 sm:px-4 sm:text-sm">
          {name}<span className={'rounded-full px-2 py-0.5 text-xs '+(filter===name?'bg-white/20':'bg-slate-100')}>{source.filter(test).length}</span>
        </button>)}
    </div>}
    <p className="sr-only" role="status">{results.length} results</p>
    {!results.length?<div className="py-8 text-center">
      <h3 className="mb-3 font-semibold">{q?'No matches in this view':'No items in this view'}</h3>
      <button className="text-link" onClick={()=>reset(view)}>Show all</button>
    </div>:cards?<CourseCards courses={results}/>:<div className="space-y-3">
      {results.map(group=><Requirement key={group.name} group={group} guide={guide} searching={Boolean(q)}/>)}
    </div>}
  </section>
}

export function Dashboard({record,mode}) {
  const guide=mode==='guide', demo=mode==='demo'
  return <main className="page py-7 sm:py-10">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="eyebrow">Y23 / {demo?'SAMPLE DASHBOARD':record.branch||'HTR'}</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{guide?'Exit requirements':'Degree progress'}</h1>
      </div>
      {guide||demo?<SignIn/>:<a className="action" href="/dashboard.html">Course pool &amp; shortlist →</a>}
    </div>
    <div className="mt-3 text-sm text-slate-600">
      {demo && 'Fictional example. Sign in to view your own courses.'}
      {guide && 'Select a category to see course codes and branch conditions.'}
      {record.partial && 'Partial record. Check missing courses in ERP.'}
    </div>
    {!guide && <Summary record={record}/>}
    <Explorer record={record} guide={guide} demo={demo}/>
    <footer className="my-8 text-sm text-slate-600">Y23 IRD–HTR · Based on a workbook snapshot. Confirm equivalences and degree eligibility with your department.</footer>
  </main>
}
