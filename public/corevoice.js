// Shared browser client. Host all human-facing modules on the same COREVOICE origin.
export async function request(path,{method='GET',body}={}){if(!/^\/api\/[a-zA-Z0-9/?=&_.%-]+$/.test(path)||path.includes('..'))throw Error('Ruta inválida');const r=await fetch(path,{method,credentials:'same-origin',cache:'no-store',headers:body===undefined?{}:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})});const j=await r.json();if(!r.ok)throw Object.assign(Error(j.error||'Error de COREVOICE'),{status:r.status});return j;}
export const session=()=>request('/api/session');
export const logout=()=>request('/api/session',{method:'POST',body:{action:'logout'}});
export const tasks=date=>request('/api/checker'+(date?'?date='+encodeURIComponent(date):''));
export const saveTasks=(date,tasks)=>request('/api/checker',{method:'POST',body:{date,tasks}});
export const catalog=()=>request('/api/catalog');
