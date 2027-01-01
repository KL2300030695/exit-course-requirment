import {session, headers} from '../lib/session.js'
import {brotliDecompressSync} from 'node:zlib'

let database
export function readRecord(id) {
  database ??= JSON.parse(brotliDecompressSync(Buffer.from(process.env.HTR_Y23_PROGRESS_V1,'base64')))
  const [catalog, students] = database
  if (!Object.hasOwn(students,id)) return null
  const [branch,cgpa,registered,obtained,awaiting,indices] = students[id]
  return {branch,cgpa,registered,obtained,awaiting, courses:indices.map(i=>catalog[i])}
}
export default function handler(req,res) {
  headers(res)
  if(req.method!=='GET') return res.status(405).end()
  const user=session(req)
  if(!user) return res.status(401).end()
  if(!/^\d{10}$/.test(user.id)||Object.keys(req.query||{}).length) return res.status(403).end()
  try {
    const record=readRecord(user.id)
    if(!record) return res.status(404).end()
    res.json(record)
  } catch {
    res.status(503).end()
  }
}
