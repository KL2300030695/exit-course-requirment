import {isAdmin} from './_admins.js';
import {headers,session} from '../lib/session.js';
import {brotliDecompressSync} from 'node:zlib';
import {createHash} from 'node:crypto';
function excluded(c){const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return [c.name,c.regTitle].some(s=>['FUNDAMENTALSOFMATHEMATICS','FUNDAMENTALOFMATHEMATICS','FUNDAMENTALSOFMATHEMATICS(BIPC)','FUNDAMENTALSOFMATHEMATICSBIPC','LEADERSHIPANDMANAGEMENTSKILLS'].map(norm).includes(norm(s)))&&norm(c.code)!=='23UC4040M'&&norm(c.name)!=='LEANSIXSIGMAGREENBELTESSENTIALS';}
let records;
export function snapshot(){
  if(records)return records;
  const bytes=Buffer.from(process.env.HTR_REG_20261216_35737F,'base64');
  if(createHash('sha256').update(bytes).digest('hex')!=='35737fcf9212a322e554bdc66555f830e046971525644a6f73751be1813c9fc7')throw Error();
  const data=JSON.parse(brotliDecompressSync(bytes).toString());
  if(Object.keys(data).length!==196||Object.entries(data).some(([key,r])=>!/^\d{10}$/.test(key)||r.id!==key))throw Error();
  for(const r of Object.values(data)){for(const k of ['rows','awaitingRelevant','backlogs'])if(Array.isArray(r[k]))r[k]=r[k].filter(c=>!excluded(c));}return records=data;
}
export default function handler(req,res) {
  headers(res)
  const user = session(req)
  if (!user) return res.status(401).end()
  return res.json({authenticated:true})
}
