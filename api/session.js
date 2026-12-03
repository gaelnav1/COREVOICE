const bridge='https://corevoice-bridge.vercel.app';
const name='__Host-corevoice-employee';
function token(req){return (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||'';}
function cookie(res,value,maxAge){res.setHeader('Set-Cookie',name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+maxAge);}
function valid(t){return /^cv_[a-f0-9]{24}\.[A-Za-z0-9_-]{43}$/.test(t);}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(!['GET','POST'].includes(req.method))return res.status(405).end();
 if(req.method==='POST'){
  if(req.headers.origin!=='https://'+req.headers.host||!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(403).json({error:'Origen no permitido'});
  if(req.body?.action==='logout'){cookie(res,'',0);return res.json({ok:true});}
 }
 const t=req.method==='POST'?String(req.body?.password||'').trim():token(req);
 if(!valid(t))return res.status(req.method==='POST'?401:200).json({authenticated:false,error:'Clave de empleado inválida'});
 try{
  const r=await fetch(bridge+'/api/session',{headers:{Authorization:'Bearer '+t},redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw Error('Bridge HTTP '+r.status);
  const j=await r.json();
  const ok=j.authenticated&&j.user==='AG3'&&j.scopes?.includes('checker:ag3:read');
  if(!ok){cookie(res,'',0);return res.status(req.method==='POST'?403:200).json({authenticated:false,error:'Clave revocada, incorrecta o sin permiso de lectura AG3'});}
  if(req.method==='POST'){if(String(req.body?.user||'').trim().toUpperCase()!==j.user)return res.status(403).json({error:'Usuario incorrecto'});cookie(res,t,28800);}
  return res.json({authenticated:true,user:j.user,scopes:j.scopes});
 }catch{return res.status(503).json({error:'COREVOICE BRIDGE no disponible'});}
}
