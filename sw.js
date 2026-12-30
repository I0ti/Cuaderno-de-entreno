/* Guarda la app en el móvil para que abra sin conexión. Los registros no pasan por aquí. */
const C='cuaderno-21d36ae457',A=["./", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png", "courier-400.woff2", "courier-700.woff2", "arimo-400.woff2", "arimo-700.woff2", "bodoni.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(a=>new Request(a,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cuaderno-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 /* La página: primero la red (así llegan los cambios); si no hay o tarda más de 3 s, la guardada */
 if(q.mode==='navigate'){const guardada=()=>caches.open(C).then(c=>c.match('./'));
  const red=fetch(q.url,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});
  const lenta=new Promise(ok=>setTimeout(ok,3000)).then(guardada).then(r=>r||red);
  e.respondWith(Promise.race([red,lenta]).catch(()=>guardada().then(r=>r||red)));return}
 e.respondWith(caches.open(C).then(c=>c.match(q)).then(r=>r||fetch(q)))});
