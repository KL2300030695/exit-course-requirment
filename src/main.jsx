import {useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Header,Home} from './Home'
import {Dashboard} from './Dashboard'
import {sample} from './sample'

const params=new URLSearchParams(location.search)
const mode=location.pathname==='/'||location.pathname==='/index.html'?'home':
  params.has('guide')?'guide':params.has('demo')?'demo':'personal'

function Student() {
  const [record,setRecord]=useState(null)
  const [message,setMessage]=useState('Loading your courses…')
  useEffect(()=>{
    const controller=new AbortController()
    async function load() {
      const response=await fetch('/api/progress',{cache:'no-store',signal:controller.signal})
      if(response.status===401) return location.replace('/')
      if(response.status===403) return location.replace('/dashboard.html')
      if(response.status===404) return setMessage('No Y23 record found. Contact your coordinator.')
      if(!response.ok) throw Error()
      setRecord(await response.json())
    }
    load().catch(()=>{
      if(!controller.signal.aborted) setMessage('Records are temporarily unavailable. Try refreshing.')
    })
    return ()=>controller.abort()
  },[])
  return record?<Dashboard mode="personal" record={record}/>:<main className="page py-10">
    <p role="status">{message}</p>
    <a href="/dashboard.html" className="text-link">Course pool &amp; shortlist →</a>
  </main>
}

function App() {
  return <>
    <Header signedIn={mode==='personal'}/>
    {mode==='home'?<Home error={params.get('error')}/>:mode==='personal'?<Student/>:
      <Dashboard mode={mode} record={mode==='demo'?sample():{courses:[]}}/>}
  </>
}
const root=createRoot(document.getElementById('root'))
root.render(<App/>)
if(mode==='personal') {
  window.addEventListener('pagehide',()=>root.unmount())
  window.addEventListener('pageshow',e=>{if(e.persisted) location.reload()})
}
