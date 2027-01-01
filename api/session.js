import {headers, session} from '../lib/session.js'

export default function handler(req,res) {
  headers(res)
  if (req.method !== 'GET') return res.status(405).end()
  if (!session(req)) return res.status(401).end()
  return res.json({authenticated:true})
}
