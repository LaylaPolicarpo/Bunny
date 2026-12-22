// O app mudou para https://bunny-chat.github.io/ : este arquivo só desliga a versão antiga.
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('app-')||k==='figurinhas-v1')await caches.delete(k);await clients.claim();(await clients.matchAll({type:'window'})).forEach(c=>c.navigate(c.url).catch(()=>{}))})()));
