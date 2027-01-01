import {Icon} from './Icon'

export function Header({signedIn}) {
  return <header className="border-b border-indigo-100 bg-white">
    <nav className="page flex items-center gap-3 py-4 text-sm font-semibold sm:gap-7">
      <a href="/" className="mr-auto flex items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-xl">
        <span className="grid size-10 place-items-center rounded-xl bg-indigo-700 font-bold text-white">KL</span>
        HTR Portal
      </a>
      <a className="hidden hover:text-indigo-700 sm:block" href="/progress.html?guide">Course guide</a>
      <a className="inline-flex items-center gap-1.5 hover:text-indigo-700" href="https://newerp.kluniversity.in/index.php">
        KL ERP <svg className="size-4" viewBox="0 0 16 16" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" fill="none"><path d="M3 13 13 3M4 3h9v9"/></svg>
      </a>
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

const links=[
  ['book','Course guide','Check required categories and credits.','/progress.html?guide','bg-indigo-100 text-indigo-700'],
  ['check','Sample dashboard','Try the course cards with sample data.','/progress.html?demo','bg-emerald-100 text-emerald-800'],
  ['clock','University ERP','Verify results and register for courses.','https://newerp.kluniversity.in/index.php','bg-amber-100 text-amber-800']
]
export function Home() {
  return <main className="page py-5 sm:py-10">
    <section className="hero grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-[46%_54%]">
      <div className="flex flex-col items-start justify-center p-6 sm:p-10 lg:py-14 xl:px-12">
        <p className="eyebrow flex items-center gap-3"><span className="rounded-md bg-indigo-100 px-2 py-1.5 tracking-normal">Y23</span> KL UNIVERSITY</p>
        <h1 className="mt-5 text-[clamp(1.9rem,10vw,3rem)] lg:text-[clamp(2.45rem,4.6vw,4.2rem)] font-extrabold leading-[1.07] tracking-[-.055em]">
          Your exit<br/><span className="text-indigo-700">requirements</span>
        </h1>
        <p className="my-6 max-w-sm leading-relaxed text-slate-600 sm:text-lg">Track your credits, see which courses you’ve completed and plan your final registrations.</p>
        <SignIn/>
        <p id="login-error" role="alert" className="mt-3 text-sm text-red-800 empty:hidden"></p>
        <p className="mt-4 text-xs font-medium leading-relaxed text-slate-500">Use your KL student or authorized faculty account.</p>
      </div>
      <img src="/art/graduates.webp" width="1160" height="773" alt="Two graduates celebrating on an illustrated campus" className="h-full w-full object-cover object-center"/>
    </section>
    <h2 className="mb-4 mt-8 text-xl font-bold tracking-tight">Quick links</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {links.map(([icon,title,description,url,color])=>
        <a key={url} href={url} className="group flex items-start gap-3 rounded-2xl border border-indigo-100 bg-white p-5 hover:border-indigo-300 hover:shadow-md motion-safe:transition">
          <span className={'grid size-10 shrink-0 place-items-center rounded-xl '+color}><Icon name={icon}/></span>
          <div className="flex-1">
            <h3 className="flex justify-between gap-1 font-bold tracking-tight group-hover:text-indigo-700">{title}
              <span className="text-indigo-600" aria-hidden="true">→</span>
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
          </div>
        </a>)}
    </div>
  </main>
}
