// Guarda o app no celular para abrir sem internet.
// Trocou uma imagem mantendo o mesmo nome? Aumente o número da versão.
const CACHE = "treino-v1";
const FILES = [
  "./",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "gifs/supino_reto.gif",
  "gifs/remada_curvada.gif",
  "gifs/desenvolvimento_halteres.webp",
  "gifs/puxada_alta.webp",
  "gifs/triceps_polia.webp",
  "gifs/rosca_direta.webp",
  "gifs/agachamento_livre.webp",
  "gifs/mesa_flexora.webp",
  "gifs/cadeira_extensora.webp",
  "gifs/panturrilha_em_pe.webp",
  "gifs/abdominal_supra.webp",
  "gifs/puxada_alta_barra_fixa.webp",
  "gifs/supino_inclinado_halteres.webp",
  "gifs/remada_unilateral.webp",
  "gifs/elevacao_lateral.webp",
  "gifs/crucifixo_invertido.webp",
  "gifs/rosca_martelo.webp",
  "gifs/triceps_testa_frances.webp",
  "gifs/stiff_terra_romeno.webp",
  "gifs/afundo_halteres.webp",
  "gifs/cadeira_flexora.webp",
  "gifs/panturrilha_sentado.webp",
  "gifs/prancha_abdominal.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("treino-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const save = (res) => {
    if (res.ok) {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
    }
    return res;
  };
  if (e.request.mode === "navigate") {
    // Página: busca a versão nova; sem rede, usa a salva.
    e.respondWith(fetch(e.request).then(save).catch(() => caches.match(e.request).then((r) => r || caches.match("./"))));
  } else {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then(save)));
  }
});
