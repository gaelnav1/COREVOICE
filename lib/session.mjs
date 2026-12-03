import {createHmac,timingSafeEqual,randomBytes} from 'node:crypto';
const cookie='__Host-corevoice';
function secret(){const s=process.env.COREVOICE_SESSION_SECRET;return s&&s.length>=32?s:null;}
function sign(v){return createHmac('sha256',secret()).update(v).digest('base64url');}
function equal(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function session(req){if(!secret())return null;try{const value=(req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1);if(!value)return null;const [payload,sig,...rest]=value.split('.');if(rest.length||!sig||!equal(sig,sign(payload)))return null;const claims=JSON.parse(Buffer.from(payload,'base64url').toString());return claims.exp>Date.now()&&claims.sub==='AG3'&&claims.iss==='corevoice'?claims:null;}catch{return null;}}
export function login(req,res){const password=process.env.COREVOICE_PASSWORD;const input=req.body?.password;if(!secret()||!password||password.length<16||typeof input!=='string'||!equal(input,password))return false;const payload=Buffer.from(JSON.stringify({iss:'corevoice',sub:'AG3',exp:Date.now()+8*3600000,nonce:randomBytes(16).toString('hex')})).toString('base64url');res.setHeader('Set-Cookie',cookie+'='+payload+'.'+sign(payload)+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800');return true;}
export function logout(res){res.setHeader('Set-Cookie',cookie+'=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');}
export function sameOrigin(req){try{return !!req.headers.origin&&new URL(req.headers.origin).host===req.headers.host;}catch{return false;}}
