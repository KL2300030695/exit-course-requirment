import {Icon} from './Icon'

function Badge({state}) {
  const good=['Passed','Met'].includes(state)
  const waiting=state==='Awaiting'
  const color=good?'bg-emerald-50 text-emerald-800':waiting?'bg-amber-50 text-amber-900':'bg-orange-50 text-orange-900'
  return <span className={'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold '+color}>
    <Icon name={good?'check':waiting?'clock':'alert'} className="size-4"/>
    {state==='Passed'?'Completed':state}
  </span>
}

const subjectStyles={
  math:'bg-amber-100 text-amber-800', book:'bg-teal-50 text-teal-800',
  code:'bg-indigo-50 text-indigo-700', lab:'bg-blue-50 text-blue-700'
}
function courseTitle(title) {
  if(!title || title!==title.toUpperCase()) return title
  return title.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase())
    .replace(/\b(ai|iot|sql|ml|aws|dbms|crt|ii|iii|iv|nptel|erp|html|css|api|ibm|ccna)\b/gi,s=>s.toUpperCase())
}

export function CourseCards({courses}) {
  return <div className="card-grid">{courses.map(([code,title,,state,credits],i)=>{
    const subject=/^(22|23)(CS|SC|AD|CI|SD)|^CRTCOD/.test(code)?'code':
      /^(22|23)(CY|PH|BT)/.test(code)?'lab':/^23MT/.test(code)?'math':'book'
    return <article key={code+'-'+i} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <span className={'grid size-10 place-items-center rounded-xl '+subjectStyles[subject]}>
          <Icon name={subject} className="size-6"/>
        </span>
        <Badge state={state}/>
      </div>
      <h3 className="break-words text-lg font-semibold leading-snug tracking-tight">{courseTitle(title)||code}</h3>
      <div className="mt-auto flex justify-between gap-3 border-t border-slate-100 pt-3 text-sm text-slate-600">
        <span className="break-all font-mono">{code}</span>
        <span className="text-right font-semibold">{credits||state==='Passed'?credits+' cr':'Credits pending'}</span>
      </div>
    </article>
  })}</div>
}

export function Requirement({group:g,guide,searching}) {
  return <details open={searching} className="group rounded-2xl border border-slate-200 bg-white px-4 open:pb-4">
    <summary className="flex cursor-pointer list-none items-center gap-3 py-4">
      <div className="flex flex-1 flex-wrap items-center justify-between gap-1">
        <b>{g.name}</b>
        <span className="text-sm text-slate-600">{!guide && g.done+' / '}{g.name==='PCC'?'5–7':g.count}
          {g.count===1?' course':' courses'}{g.credits?' · '+(guide?'':g.earned+' / ')+g.credits+' cr':''}</span>
      </div>
      {!guide && <>
        <progress className="hidden h-2 w-1/6 accent-indigo-700 sm:block" aria-label={g.name+' course count'} max={g.count} value={Math.min(g.count,g.done)}/>
        <Badge state={g.status}/>
      </>}
      <span className="text-xl text-indigo-700 group-open:rotate-45" aria-hidden="true">+</span>
    </summary>
    <div className="space-y-3 text-sm text-slate-600">
      {g.note && <p>{g.note}</p>}
      {g.name.startsWith('OE') && <p>Complete one approved elective in this slot in semester 4.1 or 4.2.</p>}
      {g.name.startsWith('BSC - SE') && <p>{g.name.endsWith('3')?'CSE and CSIT only.':'CSE, CSIT and AIDS only.'}</p>}
      {g.matches.length>0 && <CourseCards courses={g.matches}/>}
      <div className="flex flex-wrap gap-2">{g.codes.map(code=><code key={code} className="rounded-lg bg-slate-100 px-2 py-1">{code}</code>)}</div>
    </div>
  </details>
}
