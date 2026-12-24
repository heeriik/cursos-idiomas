/* Da a index.html, fuera de Claude, lo mismo que tiene dentro:
   - las lecciones salen de los archivos JSON de lecciones/
   - las lecciones hechas se guardan en este navegador (localStorage)
   - el botón de instalar usa la instalación del navegador o explica los pasos */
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

/* Instalar: usa la ventana del navegador si la ofrece; si no, explica los pasos para ese aparato. */
let aviso;addEventListener('beforeinstallprompt',e=>{e.preventDefault();aviso=e});
const pasos=()=>{const u=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
 if(ios)return['Pulsa el botón Compartir: un cuadrado con una flecha hacia arriba.','Baja por la lista y pulsa «Añadir a pantalla de inicio».','Pulsa «Añadir». La app aparecerá con tus otras apps.'];
 if(/Android/.test(u))return['Abre el menú del navegador: los tres puntos.','Pulsa «Instalar» o «Añadir a pantalla de inicio».','Confirma. La app aparecerá con tus otras apps.'];
 if(/Macintosh/.test(u)&&/Safari/.test(u)&&!/Chrome|Chromium|Edg/.test(u))return['Arriba, en la barra de menús, abre «Archivo».','Elige «Añadir al Dock».','Pulsa «Añadir».'];
 if(/Firefox/.test(u))return['Abre esta misma página en Chrome o en Edge.','Pulsa otra vez «Instalar».','Si prefieres seguir en Firefox, guárdala en favoritos: funciona igual.'];
 return['Abre el menú del navegador: los tres puntos, arriba a la derecha.','Busca «Instalar» o «Instalar esta página como aplicación».','Si no aparece, guarda la página en favoritos: funciona igual.']};
const explica=()=>{const d=document.createElement('dialog'),h=document.createElement('h2'),o=document.createElement('ol'),b=document.createElement('button');
 d.style.cssText='max-width:min(440px,calc(100vw - 32px));border:0;border-radius:14px;padding:22px 24px;background:var(--bg);color:var(--ink)';
 h.textContent='Cómo instalar la app';h.id='instalar-titulo';h.style.margin='0';d.setAttribute('aria-labelledby',h.id);o.style.paddingLeft='1.3em';
 for(const p of pasos()){const l=document.createElement('li');l.textContent=p;l.style.margin='8px 0';o.append(l)}
 b.textContent='Entendido';b.className='go';b.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(h,o,b);document.body.append(d);d.showModal()};
const instalada=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const escritorio=async()=>instalada()?null:{install:{state:async()=>'available',
 request:async()=>{if(!aviso){explica();return'cancelled'}
  const a=aviso;aviso=null;a.prompt();const{outcome}=await a.userChoice;return outcome==='accepted'?'unavailable':'cancelled'}}};

window.claude??={use:async n=>n==='db'?{collection:coleccion,doc:documento}:n==='desktop'?escritorio():null};
navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
