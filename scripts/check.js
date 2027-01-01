import {readRecord} from '../api/progress.js'
import {snapshot} from '../api/session.js'
import {brotliDecompressSync} from 'node:zlib'
if (process.env.VERCEL_ENV==='production'&&!process.env.HTR_Y23_PROGRESS_V1) throw Error('Missing progress data')
if (process.env.HTR_Y23_PROGRESS_V1) {
  const [,students]=JSON.parse(brotliDecompressSync(Buffer.from(process.env.HTR_Y23_PROGRESS_V1,'base64')))
  if(Object.keys(students).length!==196) throw Error('Unexpected cohort size')
  for(const id of Object.keys(students)){
    const r=readRecord(id)
    if(!r.courses.length||!Number.isFinite(r.cgpa)) throw Error('Incomplete progress data')
  }
}
if(process.env.HTR_REG_20261216_35737F) snapshot()
