const notes = {
  1:'Six CRT courses count as one audit unit. Confirm equivalent CRT versions.',
  3:'Applied Physics (22PH4102, 4 credits) needs confirmation as an equivalent.',
  4:'The list shows 23CY001. Confirm Engineering Chemistry (23CY1001, 4 credits) with faculty.',
  6:'Count a course once across modes. Confirm the accepted ESC combination.',
  9:'Ask whether 23UC0029 is allocated in semester 4.2.',
  10:'Optional for AIDS. Confirm whether 23CS03HF applies to FCC or HFC.',
  12:'ERP uses 23MB0001 and 23MB0002. Confirm equivalence to the listed ME codes.',
  16:'Complete 5–7 distinct courses depending on mode, with exactly 28 credits.',
  17:'Check the course against your specialization.',
  18:'Check the course against your specialization.',
  19:'The table requires two courses and 8 credits. The course list says one. Confirm both phases.',
  21:'The table says at least two courses and 6 credits. The course list says three.',
  23:'Four global certifications and one Linguaskills certification. Confirm certification acceptance.',
  24:'The course list includes PE-3 but the credit table omits it. Confirm with faculty.'
}
export function audit(rules,record) {
  const {branch,courses,partial}=record
  return rules.flatMap(([name,count,credits,codes],index)=>{
    const n=index+1
    if((branch==='ECE'&&[3,4,5].includes(n))||(branch==='AIDS'&&n===5)||
       (branch!=='AIDS'&&branch&&n===10)) return []
    const matches=courses.filter(([code,,bucket])=>{
      if(n===12&&bucket==='ME') return true
      if(n===3&&code==='22PH4102') return true
      if(n===4&&code==='23CY1001') return true
      if(n===23) return code==='23UC1202L'||/^23CC/.test(code)||bucket==='VAC-CERT'
      if(n>=13&&n<=15) return bucket==='OE'+(n-12)
      if(n===1&&code.startsWith('CRT')) return true
      if(n===7&&bucket==='HFC') return false
      return codes.includes(code)
    })
    const passed=new Map()
    for(const [code,,,state,value] of matches) {
      if(state!=='Passed') continue
      const key=[6,16,21].includes(n)?code.replace(/(\d)[AREO]$/,'$1'):code
      passed.set(key,Math.max(value,passed.get(key)||0))
    }
    const earned=[...passed.values()].reduce((a,b)=>a+b,0)
    let done=passed.size
    if(n===1) {
      const crt=[...passed.keys()].filter(code=>code.startsWith('CRT')).length
      done=done-crt+Number(crt>=6)
    }
    const met=n===16?done>=5&&done<=7&&earned===28:done>=count&&earned>=credits
    const review=([3,4,12].includes(n)&&matches.some(c=>!codes.includes(c[0])))||[19,21,23,24].includes(n)||matches.some(c=>c[3]==='Review')||
      (n===16&&(earned>28||done>7))||(n===7&&passed.has('23CS03HF'))
    const status=n===10?'Optional':review?'Review':met?'Met':
      matches.some(c=>c[3]==='Awaiting')?'Awaiting':partial?'Check ERP':'Open'
    return [{name,count,credits,codes,matches,earned,done,status,note:notes[n]}]
  })
}
