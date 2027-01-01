import {ORIGIN,headers,cookie} from '../lib/session.js';

export default function logout(req,res){
  headers(res);
  if(req.method==='GET') return res.redirect(303,'/');
  if(req.method!=='POST'){
    res.setHeader('Allow','GET, POST');
    return res.status(405).end();
  }
  const origin=req.headers.origin;
  const site=req.headers['sec-fetch-site'];
  // Older dashboards used no-referrer, which can send Origin: null on form POST.
  const privateForm=(origin===undefined||origin==='null')&&site==='same-origin';
  if((site && site!=='same-origin') || (origin!==ORIGIN&&!privateForm))
    return res.status(403).send('Sign out from the dashboard on the original site.');
  res.setHeader('Set-Cookie',cookie('__Host-htr','',0));
  return res.redirect(303,'/');
}