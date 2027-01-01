// 電波がないときも開けるように、必要なファイルを端末に置く。中身が変わると CACHE の名前が変わり、次に開いたときに新しい版へ切り替わる
const PRE='chinese-1-',CACHE=PRE+'48c7fccd5aea',FILES=["./", "font-500.woff2", "font-700.woff2", "font-900.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "snd.js", "words.js"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
// 同じ住所に2つのアプリがあるので、消すのは自分の古い分だけ。音声(-snd)はページのほうで出し入れする
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PRE)&&k!==CACHE&&k!==PRE+'snd').map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data==='go')skipWaiting()});
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
