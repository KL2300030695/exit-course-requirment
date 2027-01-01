const paths = {
  math:'M5 4h14M5 20h14M17 4l-8 16M6 9h12',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
  check:'m5 12 5 5L20 6',
  clock:'M12 3a9 9 0 1 0 .01 0M12 7v6l3 2',
  alert:'M12 3a9 9 0 1 0 .01 0M12 7v6m0 4v.1'
}

export function Icon({name, className='size-5'}) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={className}
      fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}
