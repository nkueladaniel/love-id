/* Israella Life : reçoit les rappels et ouvre l'app quand on touche la notification. */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(x){m={title:'Israella Life',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(m.title||'Israella Life',{body:m.body||'',icon:'icon.png',badge:'icon.png',tag:m.tag,renotify:true,vibrate:[200,100,200],data:{url:m.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data||{}).url||'./',self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.startsWith(self.registration.scope)){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
