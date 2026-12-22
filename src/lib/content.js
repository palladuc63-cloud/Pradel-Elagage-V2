/*
  Contenu éditable du back-office (Pradel BO), récupéré au build.

  - `loadBlocks()`  → GET /api/public/blocks  → { "clé": "valeur" }
  - `loadPublic()`  → GET /api/public/content → { settings, slides, … }

  Chaque page passe toujours un repli codé en dur : si le BO est
  inaccessible ou la clé absente, le site affiche le texte du repo.
  BO_API_URL est posé par infra/site-publish.sh sur le VPS ; en local
  on tape l'API publique du site en prod.
*/

const BO_API = import.meta.env.BO_API_URL || 'https://www.pradel-elagage.fr';

async function fetchJson(path) {
  try {
    const res = await fetch(`${BO_API}${path}`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

let blocksPromise;
export function loadBlocks() {
  blocksPromise ??= fetchJson('/api/public/blocks').then((j) => j ?? {});
  return blocksPromise;
}

let publicPromise;
export function loadPublic() {
  publicPromise ??= fetchJson('/api/public/content').then((j) => j ?? {});
  return publicPromise;
}

// Bloc texte simple — repli si absent ou vide.
export function b(blocks, key, fallback) {
  const v = blocks[key];
  return typeof v === 'string' && v.trim() ? v : fallback;
}

// Bloc liste (JSON) — repli si absent ou invalide.
export function bl(blocks, key, fallback) {
  const v = blocks[key];
  if (typeof v !== 'string' || !v.trim()) return fallback;
  try {
    const arr = JSON.parse(v);
    return Array.isArray(arr) && arr.length ? arr : fallback;
  } catch {
    return fallback;
  }
}

// Markdown-lite pour les blocs édités depuis le BO : **gras**,
// [libellé](url), retours à la ligne. Le HTML existant passe tel quel.
export function mdLite(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\n/g, '<br>');
}

// Paramètres BO (onglet Paramètres) par-dessus site.js —
// téléphone, email, adresse, zone, horaires, baseline.
export function mergeSite(site, settings = {}) {
  return {
    ...site,
    description: settings.description || site.description,
    email: settings.email || site.email,
    phone: settings.phone || site.phone,
    baseline: settings.baseline || site.baseline,
    hours: settings.hours || site.hours,
    serviceArea: settings.service_area || site.serviceArea,
  };
}

// Slides BO → format du Slider V2 ; repli homeSlides si aucune active.
export function mapSlides(slides, settings = {}, fallback) {
  if (!Array.isArray(slides) || !slides.length) return fallback;
  return slides.map((s) => ({
    image: s.imageUrl,
    alt: s.alt || s.title || '',
    eyebrow: s.eyebrow || '',
    title: s.title || settings.site_name || '',
    description: s.subtitle || settings.baseline || '',
    link: s.linkUrl || (s.projectSlug ? `/realisations/${s.projectSlug}/` : '/'),
    linkLabel: s.linkLabel || 'Découvrir',
  }));
}
