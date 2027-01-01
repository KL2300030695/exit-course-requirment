import {isAdmin} from '../api/_admins.js';
import {createHmac,timingSafeEqual} from 'node:crypto';
export const ORIGIN='https://exit-course-requirment.vercel.app',CALLBACK=ORIGIN+'/api/auth/callback/microsoft-entra-id',TTL=3600;
export const cookie=(k,v,age,path='/')=>k+'='+v+'; Path='+path+'; HttpOnly; Secure; SameSite=Lax; Max-Age='+age;
export function headers(r){r.setHeader('Cache-Control','private, no-store');r.setHeader('Referrer-Policy','no-referrer');}
function sign(d){const secret=process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET;if(!secret)throw Error();return createHmac('sha256',createHmac('sha256',secret).update('HTR session signing v1').digest()).update(d).digest('base64url');}
export function issue(id){const d=Buffer.from(JSON.stringify({id,exp:Math.floor(Date.now()/1000)+TTL})).toString('base64url');return d+'.'+sign(d);}
export function session(req){try{const t=req.cookies?.['__Host-htr']||'';if(t.length>1024)return null;const p=t.split('.');if(p.length!==2)return null;const a=Buffer.from(p[1]),b=Buffer.from(sign(p[0]));if(a.length!==b.length||!timingSafeEqual(a,b))return null;const x=JSON.parse(Buffer.from(p[0],'base64url'));return typeof x.id==='string'&&(/^\d{10}$/.test(x.id)||isAdmin(x.id))&&Number.isInteger(x.exp)&&x.exp>Math.floor(Date.now()/1000)?x:null;}catch{return null;}}