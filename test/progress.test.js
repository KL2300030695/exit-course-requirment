import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {brotliCompressSync} from 'node:zlib'
import {audit} from '../public/audit.js'
import handler from '../api/progress.js'
import {issue} from '../lib/session.js'
const rules=JSON.parse(readFileSync('public/rules.json'))
const get=(courses,branch='CSE')=>audit(rules,{branch,courses})
test('branch scope and mode equivalence',()=>{
  assert.equal(get([],'ECE').filter(g=>g.name.includes('SE -')).length,0)
  const rows=['23CS2103A','23CS2103R'].map(code=>[code,'','','Passed',4])
  assert.equal(get(rows).find(g=>g.name==='PCC').done,1)
  assert.equal(get([['23CY1001','','','Passed',4]])[3].status,'Review')
  assert.equal(get([['22PH1005','','','Awaiting',0]])[2].status,'Awaiting')
})
test('session is the sole record selector',()=>{
  process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET='test-only'
  process.env.HTR_Y23_PROGRESS_V1=brotliCompressSync(JSON.stringify([[],{
    '0000000001':['ECE',8,0,0,0,[]],'0000000002':['CSE',9,0,0,0,[]]
  }])).toString('base64')
  const token=issue('0000000001')
  function call(cookie,query={}) {
    const res={setHeader(){},status(n){this.code=n;return this},end(){},json(data){this.body=data}}
    handler({method:'GET',cookies:{'__Host-htr':cookie},query},res)
    return res
  }
  assert.equal(call('').code,401)
  assert.equal(call(token+'x').code,401)
  assert.equal(call(token,{student:'0000000002'}).code,403)
  assert.equal(call(issue('0000000003')).code,404)
  assert.equal(call(token).body.cgpa,8)
})
