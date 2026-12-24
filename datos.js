/* Da a index.html, fuera de Claude, lo mismo que tiene dentro:
   - las lecciones salen de los archivos JSON de lecciones/
   - las lecciones hechas se guardan en este navegador (localStorage)
   - el botón de instalar usa la instalación del propio navegador */
{
const indices={},oyentes={pt:[],zh:[]};
const pide=async u=>{const r=await fetch(u);if(!r.ok)throw Object.assign(new Error(u+': '+r.status),{estado:r.status});return r.json()};
const indice=(k,otra)=>{if(otra||!indices[k]){const p=pide(`lecciones/${k}/indice.json`);indices[k]=p;p.catch(()=>{if(indices[k]===p)delete indices[k]})}return indices[k]};
const doc=(datos,existe=true)=>({exists:existe,data:()=>datos,metadata:{fromCache:false}});

function coleccion(nombre){
 const k=nombre.slice(-2);let filtro=null,orden=null,tope=Infinity;
 const saca=L=>{let r=filtro?L.filter(x=>x[filtro[0]]===filtro[1]):[...L];if(orden)r.sort((a,b)=>orden[1]*(a[orden[0]]-b[orden[0]]));return{docs:r.slice(0,tope).map(x=>doc(x))}};
 const q={where:(c,_,v)=>(filtro=[c,v],q),orderBy:(c,s)=>(orden=[c,s==='desc'?-1:1],q),limit:n=>(tope=n,q),
  onSnapshot(f,mal){const o=L=>f(saca(L));oyentes[k].push(o);indice(k).then(o).catch(mal)}};
 return q;
}
function documento(ruta){
 const [tipo,id]=ruta.split('/');
 if(tipo!=='progreso')return{get:()=>pide(`lecciones/${tipo.slice(-2)}/${id}.json`).then(d=>doc(d),e=>{if(e.estado===404)return doc(null,false);throw e})};
 const clave='cursos-idiomas:progreso:'+id,lee=()=>{try{return JSON.parse(localStorage.getItem(clave))||{}}catch{return{}}};
 const guarda=async d=>{const v=lee();localStorage.setItem(clave,JSON.stringify({...v,hechas:{...v.hechas,...d.hechas}}));avisa()};
 const avisa=()=>(documento.f?.[id]||[]).forEach(f=>f(doc(lee())));
 return{onSnapshot(f){((documento.f??={})[id]??=[]).push(f);f(doc(lee()))},set:guarda,update:guarda};
}

/* Al volver a la página, mira si hay lecciones nuevas (como mucho cada diez minutos). */
let ultima=Date.now();
addEventListener('visibilitychange',()=>{if(document.hidden||Date.now()-ultima<600000)return;ultima=Date.now();
 for(const k of ['pt','zh'])indice(k,true).then(L=>oyentes[k].forEach(o=>o(L))).catch(()=>{})});

let aviso;const instalable=new Promise(r=>addEventListener('beforeinstallprompt',e=>{e.preventDefault();aviso=e;r()}));
const escritorio=async()=>{await instalable;return{install:{state:async()=>'available',
 request:async()=>{await aviso.prompt();const {outcome}=await aviso.userChoice;return outcome==='accepted'?'unavailable':'cancelled'}}}};

window.claude??={use:async n=>n==='db'?{collection:coleccion,doc:documento}:n==='desktop'?escritorio():null};
navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
