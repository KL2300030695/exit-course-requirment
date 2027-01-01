import {useEffect} from 'react'
import {Campus} from './Campus'

export function Header({signedIn}) {
  return <header className="border-b border-slate-200 bg-white">
    <nav className="page flex items-center gap-3 py-4 text-sm sm:gap-5">
      <a href="/" className="mr-auto flex items-center gap-2 font-bold tracking-tight text-teal-950 sm:text-lg">
        <span className="rounded-xl bg-teal-950 px-2.5 py-2 text-white">KL</span> HTR Portal
      </a>
      <a className="text-link" href="https://newerp.kluniversity.in/index.php">KL ERP ↗</a>
      {signedIn && <form method="post" action="/api/logout">
        <button className="rounded-lg border border-slate-300 p-2 hover:bg-slate-50">Sign out</button>
      </form>}
    </nav>
  </header>
}

export function SignIn() {
  return <a className="action" href="/api/login">
    <svg viewBox="0 0 18 18" className="size-4 fill-white" aria-hidden="true">
      <path d="M0 0h8v8H0zM10 0h8v8h-8zM0 10h8v8H0zM10 10h8v8h-8z"/>
    </svg>Sign in with Microsoft
  </a>
}

export function Home({error}) {
  useEffect(()=>{
    if(error) return
    const controller=new AbortController()
    fetch('/api/session',{cache:'no-store',signal:controller.signal})
      .then(r=>{if(r.ok) location.replace('/progress.html')}).catch(()=>{})
    return ()=>controller.abort()
  },[error])

  return <main className="page grid items-center gap-10 py-12 md:min-h-[78vh] md:grid-cols-[1.2fr_1fr] lg:gap-24">
    <section>
      <p className="eyebrow">Y23 / KL UNIVERSITY</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight lg:text-6xl">Exit requirements</h1>
      <p className="my-6 max-w-md text-lg text-slate-600">See your completed courses, check pending results and plan your final registrations.</p>
      <SignIn/>
      {error && <p role="alert" className="mt-4 text-red-800">{error==='account'?
        'Use your KL University student or authorized faculty account.':'Sign-in failed. Please try again.'}</p>}
      <p className="my-5"><a className="text-link" href="/progress.html?demo">Preview a sample dashboard →</a></p>
      <p className="max-w-md text-sm text-slate-600">Use your KL student or authorized faculty account. Sign in to ERP separately for official results and registration.</p>
    </section>
    <aside className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-teal-950/5">
      <Campus/>
      <div className="p-7">
        <p className="eyebrow">STUDENT GUIDE</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">Before you register</h2>
        <ol className="my-5 list-inside list-decimal space-y-3 text-slate-600 marker:text-teal-700">
          <li>Check credits and course categories.</li>
          <li>Verify pending results in ERP.</li>
          <li>Shortlist courses with your adviser.</li>
        </ol>
        <a className="text-link" href="/progress.html?guide">Browse all requirements →</a>
      </div>
    </aside>
  </main>
}
