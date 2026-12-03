const bridge='https://corevoice-bridge.vercel.app';
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(!['GET','POST'].includes(req.method))return res.status(405).end();
 const t=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('__Host-corevoice-employee='))?.slice('__Host-corevoice-employee='.length)||'';
 if(!/^cv_[a-f0-9]{24}\.[A-Za-z0-9_-]{43}$/.test(t))return res.status(401).json({error:'Inicia sesión con tu clave COREVOICE'});
 if(req.method==='POST'&&(req.headers.origin!=='https://'+req.headers.host||!String(req.headers['content-type']||'').startsWith('application/json')))return res.status(403).json({error:'Origen no permitido'});
 try{
  const url=new URL(bridge+'/api/checker');
  if(req.method==='GET'&&typeof req.query?.date==='string')url.searchParams.set('date',req.query.date);
  const r=await fetch(url,{method:req.method,headers:{Authorization:'Bearer '+t,...(req.method==='POST'?{'Content-Type':'application/json'}:{})},...(req.method==='POST'?{body:JSON.stringify(req.body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});
  return res.status(r.status).json(await r.json());
 }catch{return res.status(503).json({error:'COREVOICE BRIDGE no disponible'});}
}
