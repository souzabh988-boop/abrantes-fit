const CACHE = 'abrantes-fit-v1';
const FILES = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'fonts/Anton-Regular.ttf',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-header.png', "gifs/Barbell_Squat.gif","gifs/Dumbbell_Bench_Press.gif","gifs/Dumbbell_Shoulder_Press.gif","gifs/EZ-Bar_Curl.gif","gifs/Hammer_Curls.gif","gifs/Leg_Extensions.gif","gifs/Leg_Press.gif","gifs/Leverage_Incline_Chest_Press.gif","gifs/Lying_Leg_Curls.gif","gifs/One-Arm_Dumbbell_Row.gif","gifs/Reverse_Flyes.gif","gifs/Seated_Cable_Rows.gif","gifs/Side_Lateral_Raise.gif","gifs/Standing_Calf_Raises.gif","gifs/Stiff-Legged_Dumbbell_Deadlift.gif","gifs/Triceps_Pushdown_-_Rope_Attachment.gif","gifs/Wide-Grip_Lat_Pulldown.gif"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
