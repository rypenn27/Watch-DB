// ── Watch DB ───────────────────────────────────────────────────────────────
// Fully self-contained: search + specs come from data.js (WATCHES), images are
// pulled live from Wikipedia's keyless, CORS-enabled REST API. No API keys, no
// auth, no backend — just open index.html.
// ─────────────────────────────────────────────────────────────────────────────

// Wikimedia Commons image search — keyless, CORS-enabled, returns real photos.
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const imageCache = {};
// Skip logos, loose movements, casebacks, boxes, ads, and homage/replica pieces.
// Note: avoid a bare "back" — it would match "Black Bay".
const BAD_IMAGE = /(logo|svg|homage|replica|movement|caliber|calibre|\bcal\d|caseback|case[ _-]back|fondello|decoraz|\bbox\b|advert|poster|building|store|boutique|papers|warranty)/i;

function formatPrice(value) {
  if (typeof value !== 'number' || !isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  }).format(value);
}

function displayWatch(watch) {
  $('#brand').val(watch.brand ?? '');
  $('#model').val(watch.model ?? '');
  $('#reference').val(watch.reference ?? '');
  $('#movement').val(watch.movement ?? '');
  $('#caseMaterial').val(watch.caseMaterial ?? '');
  $('#caseDiameter').val(watch.caseSize ?? '');
  $('#year').val(watch.year ?? '');
  $('#waterResistance').val(watch.waterResistance ?? '');
  $('#description').val(watch.description ?? '');

  $('#price').val(formatPrice(watch.avgPrice));
  $('#priceSource').text(`${PRICE_SOURCE} · New / unworn · as of ${PRICE_AS_OF}`);

  setImage(null); // reset while we fetch
  loadImage(watch);
}

function setImage(url) {
  const box = $('#imageBox');
  if (url) {
    box.css('background-image', `url("${url}")`).addClass('has-image');
  } else {
    box.css('background-image', '').removeClass('has-image');
  }
}

// Search Wikimedia Commons for a real photo of the watch. Tries the specific
// model query first, then falls back to just the brand. Fails gracefully to
// the placeholder. The <token> passed to setImage guards against a slow earlier
// request overwriting the image of a watch the user has since navigated to.
let imageToken = 0;

function loadImage(watch) {
  const key = watch.reference || watch.imageQuery;
  const token = ++imageToken;

  // A hand-picked image always wins over live search.
  if (watch.imageUrl) {
    imageCache[key] = watch.imageUrl;
    setImage(watch.imageUrl);
    return;
  }

  if (imageCache[key] !== undefined) {
    if (token === imageToken) setImage(imageCache[key]);
    return;
  }

  const queries = [watch.imageQuery, watch.brand].filter(Boolean);
  searchCommons(queries)
    .then((url) => {
      imageCache[key] = url;
      if (token === imageToken) setImage(url);
    })
    .catch(() => {
      imageCache[key] = null;
      if (token === imageToken) setImage(null);
    });
}

// Try each query in order; resolve with the first usable image URL (or null).
function searchCommons(queries) {
  if (queries.length === 0) return Promise.resolve(null);
  const [query, ...rest] = queries;
  const params = new URLSearchParams({
    action: 'query', generator: 'search', gsrsearch: query,
    gsrnamespace: '6', gsrlimit: '12', prop: 'imageinfo',
    iiprop: 'url|mime', iiurlwidth: '800', format: 'json', origin: '*',
  });
  // Words worth matching against a filename (drop short/filler tokens).
  const terms = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2);

  return fetch(`${COMMONS_API}?${params}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => {
      const pages = Object.values(data?.query?.pages ?? {});
      pages.sort((a, b) => (a.index ?? 99) - (b.index ?? 99));

      const usable = [];
      for (const p of pages) {
        const info = (p.imageinfo || [])[0];
        if (!info || !/^image\/(jpeg|png|webp)$/.test(info.mime || '')) continue;
        if (BAD_IMAGE.test(p.title || '')) continue;
        usable.push({ title: (p.title || '').toLowerCase(), url: info.thumburl || info.url });
      }
      // Only accept a file whose name actually mentions the watch (brand/model).
      // Brand names like "Tudor" also match people and places on Commons, so a
      // blind "first result" would surface portraits or buildings. If nothing is
      // on-topic, fall through to the next query and ultimately the placeholder —
      // a blank panel beats a confidently-wrong image.
      const onTopic = usable.find((u) => terms.some((t) => u.title.includes(t)));
      if (onTopic) return onTopic.url;

      return rest.length ? searchCommons(rest) : null;
    })
    .catch(() => (rest.length ? searchCommons(rest) : null));
}

function clearFields() {
  $('#brand, #model, #reference, #movement, #caseMaterial, #caseDiameter, #year, #waterResistance, #price')
    .val('');
  $('#priceSource').text('');
  $('#description').val('');
  setImage(null);
}

// Rank matches: reference exact > brand+model contains > any field contains.
function findWatches(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const scored = WATCHES.map((w) => {
    const ref = (w.reference || '').toLowerCase();
    const brand = (w.brand || '').toLowerCase();
    const model = (w.model || '').toLowerCase();
    const combined = `${brand} ${model} ${ref} ${(w.movement || '').toLowerCase()}`;
    let score = 0;
    if (ref === q) score = 100;
    else if (ref.includes(q)) score = 60;
    else if (`${brand} ${model}`.includes(q)) score = 50;
    else if (combined.includes(q)) score = 30;
    else {
      // token match: every word in the query appears somewhere
      const tokens = q.split(/\s+/);
      if (tokens.every((t) => combined.includes(t))) score = 20;
    }
    return { w, score };
  }).filter((s) => s.score > 0);
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.w);
}

$('#searchBtn').click(function (event) {
  event.preventDefault();
  const query = $('#watchQuery').val().trim();
  if (!query) return;

  const matches = findWatches(query);
  if (matches.length === 0) {
    alert(`No watch found for "${query}".\n\nTry a brand (e.g. Rolex, Omega), a model ` +
      `(Submariner, Speedmaster), or a reference number (126610LN).`);
    clearFields();
    return;
  }
  displayWatch(matches[0]);
});

$('#randomBtn').click(function (event) {
  event.preventDefault();
  const watch = WATCHES[Math.floor(Math.random() * WATCHES.length)];
  displayWatch(watch);
});

$('#watchQuery').keydown(function (event) {
  if (event.key === 'Enter') $('#searchBtn').click();
});

// ── Tourbillon ────────────────────────────────────────────────────────────
// The SVG skeleton lives in index.html; here we generate the intricate,
// repetitive geometry (minute track, escape-wheel teeth, balance screws, and
// the spiral hairspring) so it stays crisp and easy to tweak. Animation is
// entirely CSS — this only draws the static shapes.
const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(name, attrs) {
  const el = document.createElementNS(SVG_NS, name);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}

function buildTourbillon() {
  // Minute track: 60 marks, every 5th one longer.
  const ticks = document.getElementById('tbTicks');
  if (ticks) {
    for (let i = 0; i < 60; i++) {
      const a = (i * Math.PI) / 30;
      const long = i % 5 === 0;
      const r1 = long ? 78 : 81;
      ticks.appendChild(svgEl('line', {
        x1: (100 + r1 * Math.sin(a)).toFixed(2),
        y1: (100 - r1 * Math.cos(a)).toFixed(2),
        x2: (100 + 86 * Math.sin(a)).toFixed(2),
        y2: (100 - 86 * Math.cos(a)).toFixed(2),
        'stroke-width': long ? 1.8 : 1.1,
      }));
    }
  }

  // Escape wheel: pointed teeth around its hub at (100, 52).
  const teeth = document.getElementById('tbEscapeTeeth');
  if (teeth) {
    const cx = 100, cy = 52, r = 13, n = 15;
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i * 2 * Math.PI) / n;
      const next = a + (2 * Math.PI) / n;
      const tip = a + 0.42 * ((2 * Math.PI) / n);
      d += `M${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`
        + ` L${(cx + (r + 4.5) * Math.cos(tip)).toFixed(2)} ${(cy + (r + 4.5) * Math.sin(tip)).toFixed(2)}`
        + ` L${(cx + r * Math.cos(next)).toFixed(2)} ${(cy + r * Math.sin(next)).toFixed(2)} `;
    }
    teeth.setAttribute('d', d);
  }

  // Balance wheel: eight timing screws evenly around the rim (r = 40).
  const screws = document.getElementById('tbScrews');
  if (screws) {
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      screws.appendChild(svgEl('circle', {
        cx: (100 + 40 * Math.cos(a)).toFixed(2),
        cy: (100 + 40 * Math.sin(a)).toFixed(2),
        r: 2.2,
      }));
    }
  }

  // Hairspring: an Archimedean spiral coiling out from the centre.
  const hs = document.getElementById('tbHairspring');
  if (hs) {
    const turns = 3.4, rMax = 30, steps = 220;
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * 2 * Math.PI;
      const r = 3 + (rMax - 3) * t;
      d += `${i === 0 ? 'M' : 'L'}${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)} `;
    }
    hs.setAttribute('d', d);
  }
}

// Show something on first load so the app never looks empty.
$(function () {
  buildTourbillon();
  displayWatch(WATCHES[0]);
});
