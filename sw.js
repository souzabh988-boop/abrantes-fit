const CACHE = 'abrantes-fit-v2';
const FILES = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'fonts/Anton-Regular.ttf',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-header.png', "gifs/Barbell_Incline_Bench_Press_-_Medium_Grip.gif","gifs/Barbell_Squat.gif","gifs/Bent_Over_Barbell_Row.gif","gifs/Close-Grip_Front_Lat_Pulldown.gif","gifs/Dumbbell_Alternate_Bicep_Curl.gif","gifs/Dumbbell_Bench_Press.gif","gifs/Dumbbell_Flyes.gif","gifs/Dumbbell_Shoulder_Press.gif","gifs/EZ-Bar_Curl.gif","gifs/EZ-Bar_Skullcrusher.gif","gifs/Hammer_Curls.gif","gifs/Leg_Extensions.gif","gifs/Leg_Press.gif","gifs/Leverage_Incline_Chest_Press.gif","gifs/Lying_Leg_Curls.gif","gifs/One-Arm_Dumbbell_Row.gif","gifs/Reverse_Flyes.gif","gifs/Seated_Cable_Rows.gif","gifs/Seated_Calf_Raise.gif","gifs/Seated_Leg_Curl.gif","gifs/Side_Lateral_Raise.gif","gifs/Split_Squat_with_Dumbbells.gif","gifs/Standing_Calf_Raises.gif","gifs/Stiff-Legged_Dumbbell_Deadlift.gif","gifs/Triceps_Pushdown_-_Rope_Attachment.gif","gifs/Wide-Grip_Lat_Pulldown.gif"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
// Página e código: tenta a rede primeiro (para receber atualizações), cai no cache sem internet.
// Imagens e fontes: cache primeiro.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const estatico = /\.(gif|png|ttf)$/.test(url.pathname);
  if (estatico) { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request))); return; }
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
