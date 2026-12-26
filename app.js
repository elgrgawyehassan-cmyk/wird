'use strict';
/* ==========================================================
   وِرد — وِردك اليومي من القرآن
   نص: مشروع تنزيل (Tanzil.net) — الخط العثماني، حفص
   تلاوات: everyayah.com (آية آية)
   ========================================================== */

const VERSION = '1.3.2';
const AUDIO_BASE = 'https://everyayah.com/data/';
const AUDIO_CACHE = 'wird-audio-v1';
const LS_KEY = 'wird.v1';
const AYAHS_TOTAL = 6236;

const RIWAYAT = {
  hafs:  { name: 'حفص عن عاصم', data: './quran-hafs.json', on: true,
           note: 'الرواية الافتراضية — النص والتلاوات متوفرين.' },
  warsh: { name: 'ورش عن نافع', data: null, on: false,
           note: 'قيد الإضافة: محتاجة نصّ ورش نفسه (رسم الكلمات بيختلف) مع تلاواته. تسجيلات ورش موجودة، والنص لسه محتاج مصدر موثّق.' },
  qalun: { name: 'قالون عن نافع', data: null, on: false,
           note: 'قيد الإضافة: محتاجة نصّ قالون وتسجيلاته.' },
  douri: { name: 'الدوري عن أبي عمرو', data: null, on: false,
           note: 'قيد الإضافة: محتاجة نصّ الدوري وتسجيلاته.' },
  shuba: { name: 'شعبة عن عاصم', data: null, on: false,
           note: 'قيد الإضافة: محتاجة نصّ شعبة وتسجيلاته.' }
};

const RECITERS = [
{d:"Ibrahim_Akhdar_32kbps",n:"إبراهيم الأخضر",k:32,e:179},
{d:"Abu_Bakr_Ash-Shaatree_128kbps",n:"أبو بكر الشاطري",k:128,e:714},
{d:"Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net",n:"أحمد بن علي العجمي",k:128,e:714},
{d:"Ahmed_Neana_128kbps",n:"أحمد نعينع",k:128,e:714},
{d:"Akram_AlAlaqimy_128kbps",n:"أكرم العلاقمي",k:128,e:714},
{d:"Ayman_Sowaid_64kbps",n:"أيمن سويد",k:64,e:357},
{d:"Khaalid_Abdullaah_al-Qahtaanee_192kbps",n:"خالد القحطاني",k:192,e:1071},
{d:"khalefa_al_tunaiji_64kbps",n:"خليفة الطنيجي",k:64,e:357},
{d:"Ghamadi_40kbps",n:"سعد الغامدي",k:40,e:223},
{d:"Saood_ash-Shuraym_128kbps",n:"سعود الشريم",k:128,e:714},
{d:"Sahl_Yassin_128kbps",n:"سهل ياسين",k:128,e:714},
{d:"Parhizgar_48kbps",n:"شهريار برهيزكار",k:48,e:268},
{d:"Salah_Al_Budair_128kbps",n:"صلاح البدير",k:128,e:714},
{d:"Salaah_AbdulRahman_Bukhatir_128kbps",n:"صلاح بو خاطر",k:128,e:714},
{d:"Abdul_Basit_Mujawwad_128kbps",n:"عبد الباسط عبد الصمد (مجوّد)",k:128,e:1099},
{d:"Abdul_Basit_Murattal_192kbps",n:"عبد الباسط عبد الصمد (مرتل)",k:192,e:1071},
{d:"Abdurrahmaan_As-Sudais_192kbps",n:"عبد الرحمن السديس",k:192,e:1071},
{d:"AbdulSamad_64kbps_QuranExplorer.Com",n:"عبد الصمد (QuranExplorer)",k:64,e:357},
{d:"Abdullah_Basfar_192kbps",n:"عبد الله بصفر",k:192,e:1071},
{d:"Abdullaah_3awwaad_Al-Juhaynee_128kbps",n:"عبد الله عوّاد الجُهني",k:128,e:714},
{d:"Abdullah_Matroud_128kbps",n:"عبد الله مطرود",k:128,e:714},
{d:"aziz_alili_128kbps",n:"عزيز العليلي",k:128,e:714},
{d:"Hudhaify_128kbps",n:"علي الحذيفي",k:128,e:714},
{d:"Ali_Jaber_64kbps",n:"علي جابر",k:64,e:357},
{d:"Ali_Hajjaj_AlSuesy_128kbps",n:"علي حجاج السويسي",k:128,e:714},
{d:"Fares_Abbad_64kbps",n:"فارس عبّاد",k:64,e:357},
{d:"Karim_Mansoori_40kbps",n:"كريم منصوري",k:40,e:223},
{d:"MaherAlMuaiqly128kbps",n:"ماهر المعيقلي",k:128,e:714},
{d:"Maher_AlMuaiqly_64kbps",n:"ماهر المعيقلي",k:64,e:357},
{d:"Muhsin_Al_Qasim_192kbps",n:"محسن القاسم",k:192,e:1071},
{d:"Mohammad_al_Tablaway_128kbps",n:"محمد الطبلاوي",k:128,e:714},
{d:"Muhammad_Ayyoub_128kbps",n:"محمد أيوب",k:128,e:714},
{d:"Muhammad_Jibreel_128kbps",n:"محمد جبريل",k:128,e:714},
{d:"Menshawi_32kbps",n:"محمد صديق المنشاوي",k:32,e:179},
{d:"Minshawy_Teacher_128kbps",n:"محمد صديق المنشاوي (المعلّم)",k:128,e:824},
{d:"Minshawy_Mujawwad_192kbps",n:"محمد صديق المنشاوي (مجوّد)",k:192,e:1648},
{d:"Minshawy_Murattal_128kbps",n:"محمد صديق المنشاوي (مرتل)",k:128,e:714},
{d:"Muhammad_AbdulKareem_128kbps",n:"محمد عبد الكريم",k:128,e:714},
{d:"Husary_128kbps",n:"محمود خليل الحصري",k:128,e:714},
{d:"Husary_Muallim_128kbps",n:"محمود خليل الحصري (المعلّم)",k:128,e:824},
{d:"Husary_128kbps_Mujawwad",n:"محمود خليل الحصري (مجوّد)",k:128,e:1099},
{d:"Husary_Mujawwad_64kbps",n:"محمود خليل الحصري (مجوّد)",k:64,e:549},
{d:"mahmoud_ali_al_banna_32kbps",n:"محمود علي البنّا",k:32,e:179},
{d:"Alafasy_128kbps",n:"مشاري العفاسي",k:128,e:714},
{d:"Mustafa_Ismail_48kbps",n:"مصطفى إسماعيل",k:48,e:268},
{d:"Nasser_Alqatami_128kbps",n:"ناصر القطامي",k:128,e:714},
{d:"Nabil_Rifa3i_48kbps",n:"نبيل الرفاعي",k:48,e:268},
{d:"Hani_Rifai_192kbps",n:"هاني الرفاعي",k:192,e:1071},
{d:"Yasser_Ad-Dussary_128kbps",n:"ياسر الدوسري",k:128,e:714},
{d:"Yaser_Salamah_128kbps",n:"ياسر سلامة",k:128,e:714}
];

/* ---------------- helpers ---------------- */
const $ = (id) => document.getElementById(id);
const ar = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const p3 = (n) => String(n).padStart(3, '0');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function toast(msg, ms = 2400) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { t.hidden = true; }, ms);
}

/* ---------------- state ---------------- */
const DEFAULTS = {
  page: 1, mode: 'home', riwayah: 'hafs', reciter: 'Alafasy_128kbps',
  fs: 25, theme: 'board', tj: true, sel: null, dlDone: {}, seen: false,
  wird: 4, today: '', todayPages: []
};
let S = (() => {
  try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(LS_KEY) || '{}')); }
  catch (e) { return Object.assign({}, DEFAULTS); }
})();
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {} }

/* ---------------- quran data ---------------- */
let Q = null;
let pageStart = [];   // pageStart[p] = global ayah index (1-based) of page p's first ayah; pageStart[605] = 6237
let surahStart = [];  // surahStart[s] = global index of surah s's first ayah
let juzStart = [];

const giOf = (s, a) => surahStart[s] + a - 1;
function surahOf(gi) {
  let lo = 1, hi = 114;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (surahStart[mid] <= gi) lo = mid; else hi = mid - 1; }
  return lo;
}
function saOf(gi) { const s = surahOf(gi); return { s, a: gi - surahStart[s] + 1 }; }
function pageOf(gi) {
  let lo = 1, hi = 604;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (pageStart[mid] <= gi) lo = mid; else hi = mid - 1; }
  return lo;
}
function juzOf(gi) {
  let lo = 1, hi = 30;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (juzStart[mid] <= gi) lo = mid; else hi = mid - 1; }
  return lo;
}

let TJ = {};
let basCut = [];

async function loadQuran() {
  const r = RIWAYAT[S.riwayah] || RIWAYAT.hafs;
  const res = await fetch(r.data, { cache: 'force-cache' });
  if (!res.ok) throw new Error('data ' + res.status);
  Q = await res.json();
  basCut = [];
  {
    const bareBas = normText(BASMALA);
    Q.verses = Q.verses.map((t) => {
      const w = t.split(/\s+/);
      if (w.length > 4 && normText(w.slice(0, 4).join(' ')) === bareBas) {
        const cut = t.indexOf(w[4]);
        basCut.push(cut);
        return t.slice(cut);
      }
      basCut.push(0);
      return t;
    });
  }
  try {
    const t = await fetch('./tajweed.json', { cache: 'force-cache' });
    if (t.ok) TJ = await t.json();
  } catch (e) { TJ = {}; }
  for (const k in TJ) {
    const cut = basCut[+k - 1] || 0;
    if (!cut) continue;
    TJ[k] = TJ[k].map((sp) => [sp[0], Math.max(0, sp[1] - cut), Math.max(0, sp[2] - cut)]).filter((sp) => sp[2] > sp[1]);
  }

  surahStart = [0];
  for (const su of Q.surahs) surahStart.push(su.start);
  pageStart = [0];
  for (let p = 1; p <= 604; p++) pageStart.push(giOf(Q.pages[p - 1][0], Q.pages[p - 1][1]));
  pageStart.push(AYAHS_TOTAL + 1);
  juzStart = [0];
  for (let j = 1; j <= 30; j++) juzStart.push(giOf(Q.juz[j - 1][0], Q.juz[j - 1][1]));
}

/* ---------------- mushaf rendering ---------------- */
const BASMALA = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

function tjRuns(raw, spans, from, to) {
  const cls = new Array(to - from).fill(null);
  for (const sp of spans) {
    const c = sp[0], s0 = sp[1], e0 = sp[2];
    for (let k = s0; k < e0; k++) {
      if (k >= from && k < to && !cls[k - from]) cls[k - from] = c;
    }
  }
  let html = '', i = 0;
  while (i < cls.length) {
    const c = cls[i];
    let j = i + 1;
    while (j < cls.length && cls[j] === c) j++;
    const chunk = raw.slice(from + i, from + j);
    html += c ? '<i class="tj tj-' + c + '">' + chunk + '</i>' : chunk;
    i = j;
  }
  return html;
}

function verseHtml(gi, a) {
  const raw = Q.verses[gi - 1];
  const words = raw.split(/\s+/);
  const spans = (S.tj === false) ? [] : (TJ[gi] || []);
  let out = '', off = 0;
  for (const w of words) {
    const at = raw.indexOf(w, off);
    const st = at < 0 ? off : at;
    const en = st + w.length;
    out += '<span class="w">' + (spans.length ? tjRuns(raw, spans, st, en) : w) + '</span> ';
    off = en;
  }
  return '<span class="v" id="v' + gi + '" data-g="' + gi + '">' + out +
    '<span class="an">\uFD3F' + ar(a) + '\uFD3E</span></span> ';
}

function surahHeadHtml(su) {
  return '<div class="surah-head"><span class="line"></span><span class="name">سورة ' + su.name +
    '<small>' + (su.type === 'm' ? 'مكية' : 'مدنية') + ' · ' + ar(su.ayas) + ' آية</small></span><span class="line"></span></div>';
}

function pageHtml(p) {
  const from = pageStart[p], to = pageStart[p + 1] - 1;
  const parts = [];
  let open = false, i = from;
  while (i <= to) {
    const s = surahOf(i), su = Q.surahs[s - 1];
    if (i === su.start) {
      if (open) { parts.push('</p>'); open = false; }
      parts.push(surahHeadHtml(su));
      if (s !== 1 && s !== 9) parts.push('<div class="basmala">' + BASMALA + '</div>');
    }
    if (!open) { parts.push('<p class="seg-text">'); open = true; }
    parts.push(verseHtml(i, i - su.start + 1));
    i++;
  }
  if (open) parts.push('</p>');
  return parts.join('');
}

function setBand(p, suf) {
  suf = suf || '';
  const from = pageStart[p], to = pageStart[p + 1] - 1;
  const s1 = surahOf(from), s2 = surahOf(to);
  const nm = s1 === s2 ? Q.surahs[s1 - 1].name : Q.surahs[s1 - 1].name + ' · ' + Q.surahs[s2 - 1].name;
  $('bandSurah' + suf).textContent = 'سورة ' + nm + ' · الجزء ' + ar(juzOf(from));
  $('bandJuz' + suf).textContent = '';
  $('bandPage' + suf).textContent = 'صفحة ' + ar(p);
  if (!suf) {
    const su = Q.surahs[s1 - 1];
    const pr = Math.min(100, Math.max(0, ((from - su.start + 1) / su.ayas) * 100));
    const el = $('progFill');
    if (el) el.style.width = pr.toFixed(1) + '%';
  }
}

const scrollMemo = {};

function renderPage(p, opts) {
  opts = opts || {};
  scrollMemo[S.page] = $('pageBody').scrollTop;
  p = clamp(p, 1, 604);
  S.page = p; save();
  const from = pageStart[p];
  $('pageBody').innerHTML = pageHtml(p);

  if (!(opts && opts.nocount)) {
    const tp = wirdState();
    if (!tp.includes(p)) { tp.push(p); S.todayPages = tp; save(); }
  }
  const first = surahOf(from);
  setBand(p);
  $('barSurah').textContent = 'سورة ' + Q.surahs[first - 1].name;
  $('barSub').textContent = 'صفحة ' + ar(p) + ' · الجزء ' + ar(juzOf(from));
  $('pageNum').textContent = ar(p);
  $('juzNum').textContent = 'صفحة ' + ar(p);
  $('btnPrev').disabled = p <= 1;
  $('btnNext').disabled = p >= 604;

  requestAnimationFrame(fitText);
  if (opts.highlight) { highlight(opts.highlight); }
  if (opts.hits) { markHits(opts.hits); }
}

const fitCache = {};
function fitBody(body, p) {
  let fs = (p && fitCache[p]) || S.fs;
  body.style.setProperty('--fs', fs + 'px');
  if (!(p && fitCache[p])) {
    let guard = 0;
    while (body.scrollHeight > body.clientHeight + 2 && fs > 15 && guard++ < 40) {
      fs -= 1;
      body.style.setProperty('--fs', fs + 'px');
    }
    if (p) fitCache[p] = fs;
  }
  body.scrollTop = scrollMemo[p] || 0;
}
function fitText() { fitBody($('pageBody'), S.page); }

function highlight(gi) {
  document.querySelectorAll('.v.active').forEach((el) => el.classList.remove('active'));
  const el = $('v' + gi);
  if (el) {
    el.classList.add('active');
    if (!el._scrolled) { el.scrollIntoView({ block: 'center' }); el._scrolled = true; }
  }
}

function markHits(query) {
  const q = normText(query);
  if (!q) return;
  document.querySelectorAll('#pageBody .w').forEach((el) => {
    if (normText(el.textContent).includes(q)) el.classList.add('hit');
  });
}

/* ---------------- navigation ---------------- */
function goPage(p) {
  renderPage(p);
  S.sel = pageStart[clamp(p, 1, 604)];
  save();
}

function goVerse(gi, query) {
  S.sel = gi; save();
  const p = pageOf(gi);
  renderPage(p, { highlight: gi, hits: query || null });
  requestAnimationFrame(() => highlight(gi));
}

/* ---------------- index sheet ---------------- */
function buildIndex() {
  const list = $('surahList');
  list.innerHTML = Q.surahs.map((su) =>
    '<button class="surah-item" data-s="' + su.n + '">' +
    '<span class="n">' + ar(su.n) + '</span>' +
    '<span class="nm">' + su.name + '</span>' +
    '<span class="meta">' + (su.type === 'm' ? 'مكية' : 'مدنية') + ' · ' + ar(su.ayas) + ' آية</span>' +
    '</button>').join('');

  $('juzList').innerHTML = Array.from({ length: 30 }, (_, i) =>
    '<button class="num-cell" data-j="' + (i + 1) + '">' + ar(i + 1) + '</button>').join('');

  $('pageGrid').innerHTML = Array.from({ length: 604 }, (_, i) =>
    '<button class="num-cell" data-p="' + (i + 1) + '">' + ar(i + 1) + '</button>').join('');
}

function filterSurah(q) {
  q = q.trim();
  document.querySelectorAll('#surahList .surah-item').forEach((el, i) => {
    const su = Q.surahs[i];
    const hit = !q || su.name.includes(q) || su.tname.toLowerCase().includes(q.toLowerCase()) || String(su.n) === q;
    el.style.display = hit ? '' : 'none';
  });
}

function buildReciterList() {
  const list = $('reciterList');
  const items = RECITERS.slice().sort((a, b) => a.n.localeCompare(b.n, 'ar'));
  list.innerHTML = items.map((r) =>
    '<button class="surah-item" data-d="' + r.d + '">' +
    '<span class="nm">' + r.n + (S.dlDone[r.d] ? ' <span class="tick">✓</span>' : '') + '</span>' +
    '<span class="meta">' + (r.k ? ar(r.k) + ' ك.ب' : '') + ' · ' + ar(r.e) + ' م.ب تقريبًا</span>' +
    '</button>').join('');
  list.dataset.ready = '1';
}

function filterReciter(q) {
  q = q.trim();
  document.querySelectorAll('#reciterList .surah-item').forEach((el) => {
    const t = el.querySelector('.nm').textContent;
    el.style.display = !q || t.includes(q) ? '' : 'none';
  });
}

/* ---------------- audio ---------------- */
const audioEl = new Audio();
audioEl.preload = 'auto';
const objUrls = new Map();
let curGi = null, playing = false, playToken = 0;

const curReciter = () => RECITERS.find((r) => r.d === S.reciter) || RECITERS[0];
const audioUrl = (s, a) => AUDIO_BASE + curReciter().d + '/' + p3(s) + p3(a) + '.mp3';

async function getBlobUrl(url) {
  if (objUrls.has(url)) return objUrls.get(url);
  let blob = null;
  try {
    const c = await caches.open(AUDIO_CACHE);
    let res = await c.match(url);
    if (!res) {
      const net = await fetch(url, { mode: 'cors' });
      if (!net.ok) throw new Error('http ' + net.status);
      const buf = await net.arrayBuffer();
      res = new Response(buf, { headers: { 'content-type': 'audio/mpeg', 'content-length': String(buf.byteLength) } });
      c.put(url, res.clone()).catch(() => {});
    }
    blob = await res.blob();
  } catch (e) {
    return url;
  }
  const u = URL.createObjectURL(blob);
  objUrls.set(url, u);
  if (objUrls.size > 40) {
    const first = objUrls.entries().next().value;
    URL.revokeObjectURL(first[1]);
    objUrls.delete(first[0]);
  }
  return u;
}

function setPlayIcon(on) {
  $('icoPlay').hidden = on;
  $('icoPause').hidden = !on;
  $('btnPlay').setAttribute('aria-label', on ? 'إيقاف' : 'تشغيل');
  document.body.classList.toggle('playing', !!on);
}
function playerState(t) { $('playerState').textContent = t || ''; }

let nextSrc = null, nextFor = 0;
let warmEl = null;

async function playGi(gi, opts) {
  opts = opts || {};
  if (gi < 1 || gi > AYAHS_TOTAL) return;
  curGi = gi;
  const { s, a } = saOf(gi);
  S.sel = gi; save();
  if (pageOf(gi) !== S.page) renderPage(pageOf(gi));
  document.querySelectorAll('.v.active').forEach((el) => el.classList.remove('active'));
  const vel = $('v' + gi);
  if (vel) { vel.classList.add('active'); vel.scrollIntoView({ block: 'center' }); }
  $('playerAyah').textContent = Q.surahs[s - 1].name + ' · ' + ar(a);
  playerState('…');
  const token = ++playToken;
  const src = (opts && opts.pre) || await getBlobUrl(audioUrl(s, a));
  if (token !== playToken) return;
  audioEl.src = src;
  try {
    await audioEl.play();
    playing = true; setPlayIcon(true); playerState('');
  } catch (e) {
    playing = false; setPlayIcon(false); playerState('اضغط تشغيل');
  }
  const nx = gi + 1;
  if (nx <= AYAHS_TOTAL) {
    const n = saOf(nx);
    getBlobUrl(audioUrl(n.s, n.a)).then((u) => {
      if (curGi !== gi) return;
      nextSrc = u; nextFor = nx;
      try { warmEl = new Audio(u); warmEl.preload = 'auto'; warmEl.load(); } catch (e) {}
    }).catch(() => {});
  } else { nextSrc = null; nextFor = 0; }
}

audioEl.addEventListener('ended', () => {
  if (curGi && curGi < AYAHS_TOTAL) {
    const pre = (nextFor === curGi + 1) ? nextSrc : null;
    nextSrc = null; nextFor = 0;
    playGi(curGi + 1, { pre: pre });
  } else { playing = false; setPlayIcon(false); }
});
audioEl.addEventListener('error', () => { playerState('الصوت مش راضي يشتغل'); playing = false; setPlayIcon(false); });

/* ---------------- audio cache management ---------------- */
async function cachePageAudio(p, quiet) {
  const from = pageStart[clamp(p, 1, 604)], to = pageStart[clamp(p, 1, 604) + 1] - 1;
  let n = 0;
  for (let gi = from; gi <= to; gi++) {
    const { s, a } = saOf(gi);
    await getBlobUrl(audioUrl(s, a));
    n++;
  }
  if (!quiet) toast('نزلت تلاوة الصفحة (' + ar(n) + ' آية) وبقت تشتغل بدون نت');
  updateCacheSize();
}

async function updateCacheSize() {
  try {
    const c = await caches.open(AUDIO_CACHE);
    const keys = await c.keys();
    let bytes = 0;
    for (const k of keys) {
      const r = await c.match(k);
      if (r) { const b = await r.blob(); bytes += b.size; }
    }
    $('cacheSize').textContent = keys.length
      ? ar(keys.length) + ' ملف · ' + Math.round(bytes / 1048576) + ' ميجا'
      : 'مفيش صوت منزّل';
  } catch (e) { $('cacheSize').textContent = '—'; }
}

/* ---- full reciter download ---- */
const DL = { running: false, cancel: false, done: 0, bytes: 0, dir: null };

function dlUi(show) {
  $('dlBar').hidden = !show;
}
function dlProgress() {
  const pct = Math.round((DL.done / AYAHS_TOTAL) * 100);
  $('dlFill').style.width = pct + '%';
  $('dlText').textContent = 'بنزّل التلاوة · ' + ar(DL.done) + '/' + ar(AYAHS_TOTAL) +
    ' · ' + Math.round(DL.bytes / 1048576) + ' ميجا';
}

async function downloadReciter() {
  if (DL.running) { toast('فيه تنزيل شغال بالفعل'); return; }
  const r = curReciter();
  let free = null;
  try {
    if (navigator.storage && navigator.storage.estimate) {
      const q = await navigator.storage.estimate();
      if (q && q.quota) free = Math.max(0, q.quota - (q.usage || 0));
    }
  } catch (e) {}

  const msg = 'هنزّل تلاوة ' + r.n + ' كاملة.\n' +
    'الحجم التقريبي: ' + ar(r.e) + ' ميجا · ' + ar(AYAHS_TOTAL) + ' آية.\n' +
    (free !== null ? 'المتاح على الجهاز دلوقتي: ' + Math.round(free / 1048576) + ' ميجا.\n' : '') +
    'التنزيل بياخد وقت، ولو مساحة الموبايل قلت النظام ممكن يمسح الملفات.\n\nأبدأ؟';
  if (!confirm(msg)) return;

  if (navigator.storage && navigator.storage.persist) { try { await navigator.storage.persist(); } catch (e) {} }

  DL.running = true; DL.cancel = false; DL.done = 0; DL.bytes = 0; DL.dir = r.d;
  dlUi(true); dlProgress();
  const c = await caches.open(AUDIO_CACHE);
  const dir = r.d;
  let next = 1;

  const worker = async () => {
    while (!DL.cancel) {
      const gi = next++;
      if (gi > AYAHS_TOTAL) return;
      const { s, a } = saOf(gi);
      const url = AUDIO_BASE + dir + '/' + p3(s) + p3(a) + '.mp3';
      try {
        const hit = await c.match(url);
        if (hit) {
          const b = await hit.blob();
          DL.bytes += b.size;
        } else {
          const net = await fetch(url, { mode: 'cors' });
          if (net.ok) {
            const buf = await net.arrayBuffer();
            DL.bytes += buf.byteLength;
            await c.put(url, new Response(buf, {
              headers: { 'content-type': 'audio/mpeg', 'content-length': String(buf.byteLength) }
            }));
          }
        }
      } catch (e) { /* network hiccup: skip this ayah */ }
      DL.done++;
      if (DL.done % 20 === 0 || DL.done === AYAHS_TOTAL) dlProgress();
    }
  };

  await Promise.all([worker(), worker(), worker(), worker()]);
  DL.running = false;
  dlUi(false);
  if (!DL.cancel) {
    S.dlDone = S.dlDone || {};
    S.dlDone[dir] = true; save();
    buildReciterList();
    toast('خلص تنزيل ' + r.n + ' · ' + Math.round(DL.bytes / 1048576) + ' ميجا');
  } else {
    toast('وقفت التنزيل. اللي نزل محفوظ.');
  }
  updateCacheSize();
}

/* ---------------- text search ---------------- */
const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
function normText(s) {
  return s.replace(DIACRITICS, '')
    .replace(/[\u0622\u0623\u0625\u0627\u0671]/g, '\u0627')
    .replace(/\u0649/g, '\u064A')
    .replace(/\u0626/g, '\u064A')
    .replace(/\u0624/g, '\u0648')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0621/g, '')
    .replace(/[^\u0621-\u064A\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
let NORM = null;
function searchWord(q) {
  const nq = normText(q);
  if (nq.length < 2) return [];
  if (!NORM) NORM = Q.verses.map(normText);
  const out = [];
  for (let i = 0; i < NORM.length; i++) {
    if (NORM[i].includes(nq)) {
      out.push(i + 1);
      if (out.length >= 400) break;
    }
  }
  return out;
}

function renderSearch(q) {
  const meta = $('searchMeta'), list = $('searchList');
  const nq = normText(q);
  if (nq.length < 2) { meta.textContent = 'اكتب كلمتين على الأقل.'; list.innerHTML = ''; return; }
  const hits = searchWord(q);
  meta.textContent = hits.length ? ar(hits.length) + (hits.length >= 400 ? '+ نتيجة' : ' نتيجة') : 'مفيش نتيجة.';
  list.innerHTML = hits.slice(0, 200).map((gi) => {
    const { s, a } = saOf(gi);
    const words = Q.verses[gi - 1].split(/\s+/);
    const idx = words.findIndex((w) => normText(w).includes(nq));
    const from = Math.max(0, idx - 3), to = Math.min(words.length, idx + 5);
    let snip = words.slice(from, to).map((w, k) =>
      (from + k) === idx ? '<b class="hl">' + w + '</b>' : w).join(' ');
    if (from > 0) snip = '… ' + snip;
    if (to < words.length) snip += ' …';
    return '<button class="surah-item" data-g="' + gi + '" data-q="' + nq + '">' +
      '<span class="nm" style="font-size:15px;line-height:1.9">' + snip + '</span>' +
      '<span class="meta">' + Q.surahs[s - 1].name + ' · ' + ar(a) + '</span>' +
      '</button>';
  }).join('');
}

/* ---------------- diagnostics (?debug=1) ---------------- */
const DBG = {
  on: /[?&]debug=1/.test(location.search),
  el: null, sessions: 0, results: 0, kind: '-', raw: '-', toks: '-', decision: '-',
  draw() {
    if (!this.on) return;
    if (!this.el) {
      const d = document.createElement('div');
      d.id = 'dbg';
      d.style.cssText = 'position:fixed;inset-inline:6px;top:6px;z-index:9999;background:rgba(12,18,14,.94);color:#e9f0c9;font:11px/1.5 ui-monospace,Menlo,monospace;padding:8px 10px;border-radius:10px;direction:ltr;text-align:left;white-space:pre-wrap;pointer-events:none;max-height:44vh;overflow:auto';
      document.body.appendChild(d);
      this.el = d;
    }
    const rows = [
      'sessions=' + this.sessions + ' gen=' + rec.gen + ' ready=' + rec.ready + ' sr=' + (rec.sr ? 'running' : 'none'),
      'results=' + this.results + ' kind=' + this.kind + ' done=' + rec.done + ' blocked=' + rec.blocked,
      'ptr=' + rec.ptr + '/' + rec.words.length + ' errs=' + rec.errs,
      'raw: ' + this.raw,
      'toks: ' + this.toks,
      'last: ' + this.decision
    ];
    this.el.textContent = rows.join('\n');
  }
};

/* ---------------- recitation check ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const rec = {
  on: false, gi: null, words: [], ptr: 0, errs: 0, blocked: false,
  ayahs: 0, totalErrs: 0, sr: null, restarting: false,
  done: false, advance: 0, consumed: {}, until: 0, ready: false, gen: 0
};

function matchWord(spoken, target, fuzzy) {
  if (!spoken || !target) return false;
  if (spoken === target) return true;
  if (!fuzzy) return false;
  const min = Math.min(spoken.length, target.length);
  if (min < 3) return false;
  const cap = target.length >= 6 ? 2 : 1;
  const d = lev(spoken, target, cap);
  return d <= cap && d < min;
}
function lev(a, b, cap) {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  const m = a.length, n = b.length;
  let prev = new Array(n + 1), cur = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    let best = cur[0];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > cap) return cap + 1;
    const t = prev; prev = cur; cur = t;
  }
  return prev[n];
}

function reciteStart() {
  if (!SR) { $('reciteNote').textContent = 'المتصفح ده مش بيدعم التعرّف على الكلام. افتح التطبيق على كروم (أندرويد) أو سفاري (آيفون).'; return; }
  rec.gi = S.sel || pageStart[clamp(S.page, 1, 604)];
  const s0 = saOf(rec.gi).s, su0 = Q.surahs[s0 - 1];
  rec.until = su0.start + su0.ayas - 1;
  rec.on = true; rec.ayahs = 0; rec.totalErrs = 0;
  $('reciteSummary').hidden = true;
  $('btnRecStart').textContent = 'أوقف التسميع';
  $('reciteNote').textContent = 'اتكلم بصوت واضح. الكلمات بتظهر واحدة واحدة، ولو غلطت هتطلع حمرا.';
  loadAyahForRecite();
  startSR();
}

function loadAyahForRecite() {
  const gi = rec.gi;
  const { s, a } = saOf(gi);
  clearTimeout(rec.advance);
  rec.done = false;
  rec.consumed = {};
  rec.words = Q.verses[gi - 1].split(/\s+/);
  rec.ptr = 0; rec.errs = 0; rec.blocked = false;
  const su = Q.surahs[s - 1];
  $('reciteRef').textContent = 'سورة ' + su.name + ' · الآية ' + ar(a) + ' من ' + ar(su.ayas);
  const box = $('reciteWords');
  box.innerHTML = '<span class="rw-line">' +
    rec.words.map((w, i) => '<span class="rw' + (S.revealAyah ? '' : ' hidden') + '" data-i="' + i + '">' + w + '</span>').join(' ') +
    ' <span class="an">\uFD3F' + ar(a) + '\uFD3E</span></span>';
  $('heardText').textContent = '';
  $('heardText').parentElement.hidden = true;
  if (rec.on) {
    stopSR();
    setTimeout(() => { if (rec.on && !rec.sr) startSR(); }, 140);
  }
  $('btnRecAccept').hidden = true;
  $('btnRecNext').hidden = true;
  $('btnRecRepeat').hidden = false;
  setRecState('بيسمع', 'live');
}

function setRecState(t, cls) {
  const el = $('reciteState');
  el.textContent = t;
  el.className = 'recite-state' + (cls ? ' ' + cls : '');
}

function startSR() {
  if (!SR || !rec.on) return;
  try {
    const gen = ++rec.gen;
    const r = new SR();
    rec.ready = false;
    rec.consumed = {};
    DBG.sessions++;
    DBG.draw();
    r.onstart = () => { if (gen !== rec.gen) return; rec.ready = true; };
    r.lang = 'ar-SA';
    r.continuous = true;
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      if (gen !== rec.gen) return;
      if (rec.done || !rec.ready) return;
      handleResults(e.results, e.resultIndex);
    };
    r.onerror = (e) => {
      if (gen !== rec.gen) return;
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        $('reciteNote').textContent = 'محتاج إذن الميكروفون. من إعدادات المتصفح اسمح للموقع بالميكروفون وجرب تاني.';
        rec.on = false; stopSR(); $('btnRecStart').textContent = 'ابدأ التسميع';
      }
    };
    r.onend = () => {
      if (gen !== rec.gen) return;
      if (rec.on) {
        setTimeout(() => {
          if (gen !== rec.gen || !rec.on) return;
          rec.consumed = {};
          try { r.start(); } catch (x) {}
        }, 80);
      }
    };
    rec.sr = r;
    r.start();
  } catch (e) { /* ignore */ }
}

function stopSR() {
  rec.gen++;
  rec.ready = false;
  const r = rec.sr;
  rec.sr = null;
  if (r) { try { if (r.abort) r.abort(); else r.stop(); } catch (e) {} }
}

function handleResults(results, from) {
  for (let i = from; i < results.length; i++) {
    const res = results[i];
    const text = res[0].transcript;
    $('heardText').textContent = text;
    $('heardText').parentElement.hidden = false;
    const toks = text.split(/\s+/).map(normText).filter(Boolean);
    const seen = rec.consumed[i] || 0;
    DBG.results++;
    DBG.kind = res.isFinal ? 'final' : 'interim';
    DBG.raw = text;
    DBG.toks = toks.join(' ');
    DBG.decision = 'r' + i + ' seen=' + seen + ' got=' + toks.length;
    if (toks.length > seen) {
      let k = seen;
      for (; k < toks.length; k++) {
        if (!step(toks[k], res.isFinal) && !res.isFinal) break;
      }
      rec.consumed[i] = k;
    } else {
      DBG.decision += ' (nothing new)';
    }
    DBG.draw();
    if (rec.done) return;
  }
  if (!rec.done && rec.ptr >= rec.words.length) finishAyah();
}

function step(tok, isFinal) {
  const target = normText(rec.words[rec.ptr]);
  if (matchWord(tok, target, true)) {
    if (rec.blocked) { rec.blocked = false; $('btnRecAccept').hidden = true; setRecState('بيسمع', 'live'); }
    reveal(rec.ptr);
    rec.ptr++;
    markCur();
    DBG.decision = 'match "' + tok + '" @' + (rec.ptr - 1) + ' -> ptr ' + rec.ptr;
    return true;
  }
  // one word skipped?
  if (rec.ptr + 1 < rec.words.length && matchWord(tok, normText(rec.words[rec.ptr + 1]), true)) {
    markWrong(rec.ptr);
    rec.errs++;
    reveal(rec.ptr + 1);
    rec.ptr += 2;
    DBG.decision = 'skipped one: "' + tok + '" matched next';
    return true;
  }
  // repeated a previous word?
  if (rec.ptr > 0 && matchWord(tok, normText(rec.words[rec.ptr - 1]), true)) { DBG.decision = 'repeat "' + tok + '"'; return true; }
  // recogniser slipped: catch up to where he actually is
  if (isFinal) {
    for (let k = 2; k <= 4 && rec.ptr + k < rec.words.length; k++) {
      if (matchWord(tok, normText(rec.words[rec.ptr + k]), true)) {
        for (let m = 0; m < k; m++) { markWrong(rec.ptr + m); rec.errs++; }
        reveal(rec.ptr + k);
        rec.ptr += k + 1;
        return true;
      }
    }
  }
  if (!isFinal) { DBG.decision = 'no match "' + tok + '" vs "' + target + '" (interim, waiting)'; return false; }
  // wrong word: hold here
  if (!rec.blocked) {
    rec.blocked = true;
    markWrong(rec.ptr);
    rec.errs++;
    $('btnRecAccept').hidden = false;
    setRecState('وقفة — كلمة مش مظبوطة', '');
  }
  return true;
}

function markCur() {
  document.querySelectorAll('#reciteWords .rw.cur').forEach((el) => el.classList.remove('cur'));
  const el = document.querySelector('#reciteWords .rw[data-i="' + rec.ptr + '"]');
  if (el && !rec.done) el.classList.add('cur');
}

function reveal(i) {
  const el = document.querySelector('.rw[data-i="' + i + '"]');
  if (el) { el.classList.remove('hidden'); el.classList.add('done'); }
}
function markWrong(i) {
  const el = document.querySelector('.rw[data-i="' + i + '"]');
  if (el) { el.classList.remove('hidden'); el.classList.add('wrong'); }
}

function finishAyah() {
  if (rec.done) return;
  rec.done = true;
  rec.ayahs++;
  rec.totalErrs += rec.errs;
  const clean = rec.errs === 0;
  setRecState(clean ? 'تمام ✓' : ar(rec.errs) + ' خطأ', clean ? 'good' : '');
  $('btnRecAccept').hidden = true;
  $('btnRecNext').hidden = false;
  if (clean) {
    rec.advance = setTimeout(() => { if (rec.on) nextAyahRecite(); }, 1100);
  }
}

function nextAyahRecite() {
  clearTimeout(rec.advance);
  if (rec.gi >= (rec.until || AYAHS_TOTAL)) { reciteStop(true); return; }
  rec.gi++;
  S.sel = rec.gi; save();
  loadAyahForRecite();
}

function reciteStop(done) {
  rec.on = false;
  rec.done = false;
  clearTimeout(rec.advance);
  stopSR();
  $('btnRecStart').textContent = 'ابدأ التسميع';
  $('btnRecAccept').hidden = true;
  $('btnRecNext').hidden = true;
  setRecState('واقف', '');
  const sum = $('reciteSummary');
  if (rec.ayahs > 0) {
    sum.hidden = false;
    sum.innerHTML = '<b>خلصت ' + ar(rec.ayahs) + ' آية.</b><br>' +
      'أخطاء: ' + ar(rec.totalErrs) + ' · ' +
      'الآيات النظيفة: ' + ar(Math.max(0, rec.ayahs - rec.totalErrs)) + ' من ' + ar(rec.ayahs) +
      '<br><span style="color:var(--muted);font-size:11.5px">التقييم ده تقديري — التعرّف على الصوت بيغلط أحيانًا، وده مش تصحيح تجويد.</span>';
  } else {
    sum.hidden = true;
  }
}

/* ---------------- settings & UI ---------------- */
async function fillBuild() {
  const el = $('aboutBuild');
  if (!el) return;
  let line = 'النسخة ' + VERSION;
  try {
    const res = await fetch('./sw.js?t=' + Date.now(), { cache: 'no-store' });
    const txt = await res.text();
    const m = txt.match(/VERSION = '([^']+)'/);
    if (m) {
      const served = m[1].replace(/^wird-/, '');
      line += ' · الكاش ' + served;
      if (served !== 'v' + VERSION) line += ' · فيه تحديث مستني — اضغط «تحقق من التحديث»';
    }
  } catch (e) {}
  if (!(navigator.serviceWorker && navigator.serviceWorker.controller)) line += ' · نسخة ويب من غير كاش';
  el.textContent = line;
}

async function checkUpdate() {
  const btn = $('btnCheckUpdate');
  if (btn) btn.textContent = 'بيتحقق…';
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg) await reg.update();
  } catch (e) {}
  setTimeout(() => location.reload(), 1200);
}

function applyTheme() { document.documentElement.dataset.theme = S.theme; }

function fillSelects() {
  const rw = $('setRiwayah');
  rw.innerHTML = Object.entries(RIWAYAT).map(([k, v]) =>
    '<option value="' + k + '"' + (k === S.riwayah ? ' selected' : '') + (v.on ? '' : ' disabled') + '>' +
    v.name + (v.on ? '' : ' — قريبًا') + '</option>').join('');
  $('riwayahHint').textContent = RIWAYAT[S.riwayah].note;

  $('reciterName').textContent = curReciter().n;
  $('setReciterBtn').textContent = curReciter().n;
  $('setFont').value = S.fs;
  $('setWird').value = S.wird || 4;
}

function markTab(mode) {
  const want = (mode === 'read' || mode === 'listen') ? 'read' : mode;
  document.querySelectorAll('#tabbar .tab').forEach((b) => b.classList.toggle('on', b.dataset.tab === want));
}

function setMode(mode) {
  S.mode = mode; save();
  const reading = (mode === 'read' || mode === 'listen');
  $('homeView').hidden = mode !== 'home';
  $('mushafView').hidden = !reading;
  $('reciteView').hidden = mode !== 'recite';
  $('askView').hidden = mode !== 'ask';
  $('player').hidden = mode !== 'listen';
  if (reading) {
    showVeil();
  } else {
    $('veil').hidden = true;
    document.documentElement.style.setProperty('--panel-h', '0px');
  }
  markTab(mode);
  if (mode === 'home') renderHome();
  if (mode === 'recite') {
    if (!rec.on) {
      const gi0 = S.sel || pageStart[clamp(S.page, 1, 604)];
      const sa0 = saOf(gi0);
      $('reciteRef').textContent = Q.surahs[sa0.s - 1].name + ' \u00b7 \u0627\u0644\u0622\u064a\u0629 ' + ar(sa0.a);
    }
    $('heardText').textContent = '';
    $('heardText').parentElement.hidden = true;
    $('reciteWords').innerHTML = '<span style="color:var(--muted);font-family:var(--ui);font-size:13px">\u0627\u0636\u063a\u0637 \u00ab\u0627\u0628\u062f\u0623 \u0627\u0644\u062a\u0633\u0645\u064a\u0639\u00bb \u0648\u0627\u0642\u0631\u0623 \u0645\u0646 \u063a\u064a\u0631 \u0645\u0627 \u062a\u0628\u0635 \u0644\u0644\u0645\u0635\u062d\u0641. \u0627\u0644\u0643\u0644\u0645\u0627\u062a \u0647\u062a\u0638\u0647\u0631 \u0645\u0639 \u0642\u0631\u0627\u0626\u062a\u0643.</span>';
  }
  if (mode === 'listen' && !curGi) {
    const gi0 = S.sel || pageStart[clamp(S.page, 1, 604)];
    const sa0 = saOf(gi0);
    $('playerAyah').textContent = Q.surahs[sa0.s - 1].name + ' \u00b7 ' + ar(sa0.a);
    playerState('\u0627\u0636\u063a\u0637 \u062a\u0634\u063a\u064a\u0644');
  }
  if (!reading && rec.on) reciteStop(false);
}

/* ---- veil: controls that step out of the way ---- */
let veilTimer = null;
function showVeil() {
  $('veil').hidden = false;
  $('veil').classList.add('show');
  clearTimeout(veilTimer);
  fitStage();
}
function hideVeil() {
  clearTimeout(veilTimer);
  if (S.mode === 'read' || S.mode === 'listen') { showVeil(); return; }
  $('veil').classList.remove('show');
  $('veil').hidden = true;
  fitStage();
}
function fitStage() {
  const reading = (S.mode === 'read' || S.mode === 'listen');
  const vb = document.querySelector('.veil-bottom');
  const vt = document.querySelector('.veil-top');
  let h = 0, t = 0;
  if (reading && vb && !$('veil').hidden) {
    h = Math.round(vb.getBoundingClientRect().height);
    t = vt ? Math.round(vt.getBoundingClientRect().height) : 0;
  }
  document.documentElement.style.setProperty('--panel-h', h + 'px');
  document.documentElement.style.setProperty('--top-h', t + 'px');
  for (const k in fitCache) delete fitCache[k];
  try { fitText(); } catch (e) {}
}
function toggleVeil() {
  if (S.mode === 'listen') return;
  const v = $('veil');
  if (v.hidden || !v.classList.contains('show')) showVeil(); else hideVeil();
}

/* ---- home ---- */
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

function wirdState() {
  const k = todayKey();
  if (S.today !== k) { S.today = k; S.todayPages = []; save(); }
  if (!Array.isArray(S.todayPages)) S.todayPages = [];
  return S.todayPages;
}

function renderHome() {
  const pages = wirdState();
  const target = Math.max(1, S.wird || 4);
  $('wirdDone').textContent = ar(pages.length);
  $('wirdTarget').textContent = ar(target);
  $('wirdFill').style.width = Math.min(100, (pages.length / target) * 100) + '%';
  const ring = $('wirdRing');
  if (ring) {
    const pct = Math.min(1, pages.length / target);
    ring.style.background = 'conic-gradient(var(--prog-fill) ' + (pct * 360) + 'deg, rgba(255,255,255,.20) 0deg)';
  }
  const d = new Date();
  const days = ['\u0627\u0644\u0623\u062d\u062f','\u0627\u0644\u0627\u062b\u0646\u064a\u0646','\u0627\u0644\u062b\u0644\u0627\u062b\u0627\u0621','\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621','\u0627\u0644\u062e\u0645\u064a\u0633','\u0627\u0644\u062c\u0645\u0639\u0629','\u0627\u0644\u0633\u0628\u062a'];
  const months = ['\u064a\u0646\u0627\u064a\u0631','\u0641\u0628\u0631\u0627\u064a\u0631','\u0645\u0627\u0631\u0633','\u0623\u0628\u0631\u064a\u0644','\u0645\u0627\u064a\u0648','\u064a\u0648\u0646\u064a\u0648','\u064a\u0648\u0644\u064a\u0648','\u0623\u063a\u0633\u0637\u0633','\u0633\u0628\u062a\u0645\u0628\u0631','\u0623\u0643\u062a\u0648\u0628\u0631','\u0646\u0648\u0641\u0645\u0628\u0631','\u062f\u064a\u0633\u0645\u0628\u0631'];
  $('wirdDate').textContent = days[d.getDay()] + ' \u00b7 ' + ar(d.getDate()) + ' ' + months[d.getMonth()];
  $('btnWirdGo').textContent = pages.length >= target ? '\u062e\u0644\u0635\u062a \u0648\u0631\u062f \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629 \u2014 \u0627\u0642\u0631\u0623 \u0632\u064a\u0627\u062f\u0629' : (pages.length ? '\u0643\u0645\u0651\u0644 \u0648\u0631\u062f\u0643' : '\u0627\u0628\u062f\u0623 \u0648\u0631\u062f\u0643');

  const gi = ayahOfDay();
  const sa = saOf(gi);
  $('ayahOfDay').textContent = '\uFD3F' + Q.verses[gi - 1] + '\uFD3E';
  $('ayahRef').textContent = '\u0633\u0648\u0631\u0629 ' + Q.surahs[sa.s - 1].name + ' \u00b7 \u0627\u0644\u0622\u064a\u0629 ' + ar(sa.a);
  $('btnAyahOpen').dataset.g = gi;

  const last = S.page > 1 ? S.page : 0;
  if (last) {
    $('resumeCard').hidden = false;
    const f = pageStart[last];
    const sf = surahOf(f);
    $('resumeSurah').textContent = '\u0633\u0648\u0631\u0629 ' + Q.surahs[sf - 1].name;
    $('resumeSub').textContent = '\u0635\u0641\u062d\u0629 ' + ar(last) + ' \u00b7 \u0627\u0644\u062c\u0632\u0621 ' + ar(juzOf(f));
  } else {
    $('resumeCard').hidden = true;
  }
}

function ayahOfDay() {
  const d = new Date();
  const seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
  let x = (seed * 2654435761) % 4294967296;
  x = x ^ (x >>> 13);
  return (Math.abs(x) % AYAHS_TOTAL) + 1;
}

/* ---------------- hand page turn ---------------- */
let turnGuard = 0;

function wireTurn() {
  const stage = $('pageStage');
  const card = $('pageCard');
  const back = $('pageCardBack');
  const bBody = $('pageBackBody');
  const fShade = $('frontShade');
  const bShade = $('backShade');
  const EASE = 'cubic-bezier(.22,.7,.24,1)';
  let drag = null;
  let backFor = 0;

  function prepareBack(dest) {
    if (backFor === dest) { back.hidden = false; return; }
    back.hidden = false;
    bBody.innerHTML = pageHtml(dest);
    fitBody(bBody, dest);
    $('backNum').textContent = ar(dest);
    setBand(dest, 'Back');
    backFor = dest;
  }

  function setShade(t, dir) {
    fShade.style.opacity = String(Math.min(1, t * 0.9));
    bShade.style.opacity = String(Math.min(1, t * 0.5));
    fShade.classList.toggle('r', dir === 1);
    bShade.classList.toggle('r', dir === 1);
  }

  function paint(dx) {
    const w = drag.w, dir = drag.dir;
    const d = drag.blocked ? dx * 0.3 : dx;
    const t = Math.min(1, Math.abs(d) / w);
    card.style.transformOrigin = dir === 1 ? '100% 50%' : '0% 50%';
    card.style.transform = 'translate3d(' + d + 'px,0,0) rotateY(' + (dir === 1 ? t * 6 : -t * 6) + 'deg)';
    card.style.opacity = String(1 - t * 0.08);
    if (!drag.blocked) back.style.transform = 'translate3d(' + (dir === 1 ? d - w : d + w) + 'px,0,0)';
    setShade(t, dir);
  }

  function settle(d, commit) {
    const w = d.w, dir = d.dir;
    const dur = commit ? 300 : 240;
    card.style.transition = 'transform ' + dur + 'ms ' + EASE + ', opacity ' + dur + 'ms ' + EASE;
    back.style.transition = 'transform ' + dur + 'ms ' + EASE;
    if (commit) {
      card.style.transform = 'translate3d(' + (dir === 1 ? w * 1.04 : -w * 1.04) + 'px,0,0) rotateY(' + (dir === 1 ? 6 : -6) + 'deg)';
      card.style.opacity = '0.55';
      back.style.transform = 'translate3d(0,0,0)';
      setShade(1, dir);
      setTimeout(() => finish(dir), dur);
    } else {
      card.style.transform = 'translate3d(0,0,0) rotateY(0deg)';
      card.style.opacity = '1';
      if (!d.blocked) back.style.transform = 'translate3d(' + (dir === 1 ? w : -w) + 'px,0,0)';
      setShade(0, dir);
      setTimeout(() => {
        back.hidden = true;
        back.style.transition = 'none';
        back.style.transform = '';
        card.style.transition = '';
      }, dur + 20);
    }
  }

  function finish(dir) {
    card.style.transition = 'none';
    back.style.transition = 'none';
    card.style.transform = '';
    card.style.opacity = '';
    card.style.transformOrigin = '';
    back.hidden = true;
    back.style.transform = '';
    setShade(0, 1);
    goPage(S.page + dir);
    if (playing && curGi && pageOf(curGi) === S.page) {
      S.sel = curGi; save();
      highlight(curGi);
    }
    requestAnimationFrame(() => { card.style.transition = ''; });
  }

  function down(e) {
    if (drag) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(),
             w: card.getBoundingClientRect().width, dx: 0, dir: 0, engaged: false, blocked: false };
  }

  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    // reversed for a normal mushaf: pull the page to the right to go forward
    const dx = -(e.clientX - drag.x0);
    const dy = e.clientY - drag.y0;
    if (!drag.engaged) {
      if (Math.abs(dx) < 9) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.15) { drag = null; return; }
      const dir = dx < 0 ? 1 : -1;
      const dest = S.page + dir;
      drag.dir = dir;
      drag.engaged = true;
      turnGuard = performance.now() + 600;
      card.style.transition = 'none';
      back.style.transition = 'none';
      if (dest < 1 || dest > 604) {
        drag.blocked = true;
      } else {
        back.style.transform = 'translate3d(' + (dir === 1 ? -drag.w : drag.w) + 'px,0,0)';
        prepareBack(dest);
        back.style.transform = 'translate3d(' + (dir === 1 ? -drag.w : drag.w) + 'px,0,0)';
      }
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    }
    if (e.cancelable) e.preventDefault();
    drag.dx = dx;
    paint(dx);
  }

  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.engaged) return;
    const dt = Math.max(1, performance.now() - d.t0);
    const v = Math.abs(d.dx) / dt;
    const commit = !d.blocked && (Math.abs(d.dx) > d.w * 0.26 || (Math.abs(d.dx) > 36 && v > 0.5));
    settle(d, commit);
  }

  stage.addEventListener('pointerdown', down);
  stage.addEventListener('pointermove', move);
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
}

/* ---------------- events ---------------- */
function wire() {
  const goRead = (p) => { if (p) goPage(p); setMode('read'); hideVeil(true); };

  $('btnNext').onclick = () => goPage(S.page + 1);
  $('btnPrev').onclick = () => goPage(S.page - 1);
  $('btnGoPage').onclick = () => openSheet('sheetIndex', 'page');

  $('pageStage').addEventListener('click', (e) => {
    if (performance.now() < turnGuard) return;
    const v = e.target.closest('.v');
    if (v && S.mode === 'listen') { playGi(+v.dataset.g); return; }
    if (v) { S.sel = +v.dataset.g; save(); highlight(+v.dataset.g); }
    toggleVeil();
  });

  wireTurn();

  $('btnVeilHome').onclick = () => setMode('home');
  $('btnVeilSettings').onclick = () => { fillSelects(); updateCacheSize(); openSheet('sheetSettings'); };
  $('btnVeilIndex').onclick = () => openSheet('sheetIndex', 'surah');
  $('btnVeilListen').onclick = () => setMode(S.mode === 'listen' ? 'read' : 'listen');
  $('btnVeilRecite').onclick = () => setMode('recite');
  $('btnVeilAsk').onclick = () => setMode('ask');

  if ($('btnCheckUpdate')) $('btnCheckUpdate').onclick = checkUpdate;
  $('btnHomeSettings').onclick = () => { fillSelects(); updateCacheSize(); openSheet('sheetSettings'); };
  if ($('btnHomeSettings2')) $('btnHomeSettings2').onclick = () => { fillSelects(); updateCacheSize(); openSheet('sheetSettings'); };
  document.querySelectorAll('#tabbar .tab').forEach((b) => {
    b.onclick = () => {
      const t = b.dataset.tab;
      if (t === 'settings') { fillSelects(); updateCacheSize(); openSheet('sheetSettings'); return; }
      setMode(t);
    };
  });
  $('btnGoIndex').onclick = () => openSheet('sheetIndex', 'surah');
  $('btnGoRead').onclick = () => goRead(S.page);
  $('btnGoRecite').onclick = () => setMode('recite');
  $('btnGoAsk').onclick = () => setMode('ask');
  $('btnWirdGo').onclick = () => {
    const pages = wirdState();
    let p = S.page;
    for (let k = 1; k <= 604; k++) { if (!pages.includes(k)) { p = k; break; } }
    goRead(p);
  };
  $('btnAyahOpen').onclick = (e) => { goVerse(+e.currentTarget.dataset.g); setMode('read'); hideVeil(true); };
  $('btnResume').onclick = () => goRead(S.page);
  $('btnReciteBack').onclick = () => setMode('read');
  $('btnAskBack').onclick = () => setMode('read');

  document.querySelectorAll('#indexSeg .seg-btn').forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll('#indexSeg .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
      ['surah', 'juz', 'page', 'search'].forEach((k) => { $('index' + k[0].toUpperCase() + k.slice(1)).hidden = k !== b.dataset.tab; });
      if (b.dataset.tab === 'search') setTimeout(() => $('wordSearch').focus(), 80);
    };
  });
  $('surahSearch').oninput = (e) => filterSurah(e.target.value);
  $('surahList').onclick = (e) => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    const su = Q.surahs[+b.dataset.s - 1];
    closeSheet('sheetIndex');
    goVerse(su.start); setMode('read'); hideVeil(true);
  };
  $('juzList').onclick = (e) => {
    const b = e.target.closest('[data-j]');
    if (!b) return;
    closeSheet('sheetIndex');
    goVerse(juzStart[+b.dataset.j]); setMode('read'); hideVeil(true);
  };
  $('pageGrid').onclick = (e) => {
    const b = e.target.closest('[data-p]');
    if (!b) return;
    closeSheet('sheetIndex');
    goPage(+b.dataset.p); setMode('read'); hideVeil(true);
  };
  let searchTimer = null;
  $('wordSearch').oninput = (e) => {
    clearTimeout(searchTimer);
    const q = e.target.value;
    searchTimer = setTimeout(() => renderSearch(q), 180);
  };
  $('searchList').onclick = (e) => {
    const b = e.target.closest('[data-g]');
    if (!b) return;
    closeSheet('sheetIndex');
    goVerse(+b.dataset.g, b.dataset.q); setMode('read'); hideVeil(true);
  };

  $('btnReciter').onclick = () => { buildReciterList(); openSheet('sheetReciter'); };
  $('setReciterBtn').onclick = () => { buildReciterList(); openSheet('sheetReciter'); };
  $('reciterSearch').oninput = (e) => filterReciter(e.target.value);
  $('reciterList').onclick = (e) => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    S.reciter = b.dataset.d; save();
    $('reciterName').textContent = curReciter().n;
    $('setReciterBtn').textContent = curReciter().n;
    closeSheet('sheetReciter');
    toast('القارئ: ' + curReciter().n);
    if (curGi) playGi(curGi);
  };

  $('btnPlay').onclick = () => {
    if (playing) { audioEl.pause(); playing = false; setPlayIcon(false); }
    else if (audioEl.src && curGi) { audioEl.play().then(() => { playing = true; setPlayIcon(true); }).catch(() => {}); }
    else playGi(S.sel || pageStart[S.page]);
  };
  $('btnNextAyah').onclick = () => playGi((curGi || S.sel || pageStart[S.page]) + 1);
  $('btnPrevAyah').onclick = () => playGi((curGi || S.sel || pageStart[S.page]) - 1);
  $('btnCachePage').onclick = () => { toast('بنزّل صوت الصفحة…'); cachePageAudio(S.page); };
  $('dlCancel').onclick = () => { DL.cancel = true; };

  $('setRiwayah').onchange = (e) => {
    const v = e.target.value;
    if (!RIWAYAT[v].on) { e.target.value = S.riwayah; toast('الرواية دي لسه مش مضافة'); return; }
    S.riwayah = v; save(); fillSelects();
  };
  $('setFont').oninput = (e) => { S.fs = +e.target.value; save(); for (const k in fitCache) delete fitCache[k]; fitText(); };
  $('setWird').oninput = (e) => { S.wird = +e.target.value; save(); renderHome(); };
  const tjBtns = () => document.querySelectorAll('#setTj .seg-btn').forEach((x) => x.classList.toggle('active', (x.dataset.tj === '1') === (S.tj !== false)));
  tjBtns();
  if ($('btnRecReveal')) $('btnRecReveal').onclick = () => {
    S.revealAyah = !S.revealAyah; save();
    $('btnRecReveal').textContent = S.revealAyah ? 'إخفاء الآية' : 'إظهار الآية كاملة';
    document.querySelectorAll('#reciteWords .rw').forEach((el) => {
      const done = el.classList.contains('done') || el.classList.contains('wrong');
      el.classList.toggle('hidden', !S.revealAyah && !done);
    });
  };
  if ($('btnRecReveal')) $('btnRecReveal').textContent = S.revealAyah ? 'إخفاء الآية' : 'إظهار الآية كاملة';
  if ($('askSend')) {
    const askGo = () => {
      const q = ($('askInput').value || '').trim();
      if (!q) return;
      $('askInput').value = '';
      askQuestion(q);
    };
    $('askSend').onclick = askGo;
    $('askInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') askGo(); });
  }
  $('btnWordClear').onclick = playWordAudio;
  $('btnWordReciter').onclick = playWordReciter;
  $('wordClose').onclick = () => { $('sheetWord').hidden = true; };
  $('wordTabs').onclick = (e) => {
    const b = e.target.closest('[data-wtab]');
    if (b) wordTab(b.dataset.wtab);
  };
  document.querySelectorAll('.page-body').forEach((el) => {
    el.addEventListener('click', (e) => {
      const w = e.target.closest('.w');
      if (w) { e.preventDefault(); openWordSheet(w); }
    });
  });
  $('setTj').onclick = (e) => {
    const b = e.target.closest('[data-tj]');
    if (!b) return;
    S.tj = b.dataset.tj === '1'; save(); tjBtns();
    for (const k in fitCache) delete fitCache[k];
    renderPage(S.page, { highlight: S.sel || null, nocount: true });
  };
  $('setTheme').onclick = (e) => {
    const b = e.target.closest('[data-theme]');
    if (!b) return;
    S.theme = b.dataset.theme; save(); applyTheme();
    document.querySelectorAll('#setTheme .seg-btn').forEach((x) => x.classList.toggle('active', x === b));
  };
  $('btnClearAudio').onclick = async () => {
    if (!confirm('هتمسح كل الصوت المنزّل. متأكد؟')) return;
    await caches.delete(AUDIO_CACHE);
    objUrls.clear();
    S.dlDone = {}; save();
    updateCacheSize(); toast('اتمسح');
  };

  $('btnWelcomeStart').onclick = () => { S.seen = true; save(); closeSheet('sheetWelcome'); goPage(1); setMode('read'); };
  $('btnWelcomeResume').onclick = () => { S.seen = true; save(); closeSheet('sheetWelcome'); setMode('read'); };

  document.querySelectorAll('[data-close]').forEach((el) => { el.onclick = () => closeSheet(el.dataset.close); });

  $('btnRecStart').onclick = () => { if (rec.on) reciteStop(false); else reciteStart(); };
  $('btnRecAccept').onclick = () => {
    if (!rec.blocked) return;
    const el = document.querySelector('.rw[data-i="' + rec.ptr + '"]');
    if (el) { el.classList.remove('wrong'); el.classList.add('done'); }
    rec.blocked = false;
    rec.errs = Math.max(0, rec.errs - 1);
    rec.ptr++;
    $('btnRecAccept').hidden = true;
    setRecState('ماشي', '');
    if (rec.ptr >= rec.words.length) finishAyah();
  };
  $('btnRecNext').onclick = () => nextAyahRecite();
  $('btnRecRepeat').onclick = () => { if (rec.on) loadAyahForRecite(); };
}

/* ---------------- word sheet ---------------- */
let wordCtx = null;
const wordCache = {};

async function ayahWords(key) {
  if (wordCache[key]) return wordCache[key];
  const r = await fetch('https://api.quran.com/api/v4/verses/by_key/' + key +
    '?words=true&word_fields=text_uthmani,translation,transliteration');
  const j = await r.json();
  const all = (j.verse && j.verse.words) || [];
  wordCache[key] = all.filter((w) => w.char_type_name === 'word');
  return wordCache[key];
}

function placeWordSheet(el) {
  const sheet = $('sheetWord');
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const below = vh - r.bottom - 8;
  const above = r.top - 8;
  const useTop = below < 240 && above > below;
  sheet.classList.toggle('top', useTop);
  const card = sheet.querySelector('.sheet-card');
  card.style.maxHeight = Math.max(180, Math.round(useTop ? above : below)) + 'px';
}

function openWordSheet(el) {
  const v = el.closest('.v');
  if (!v) return;
  const gi = +v.dataset.g;
  const words = Array.prototype.slice.call(v.querySelectorAll('.w'));
  const idx = words.indexOf(el);
  const sa = saOf(gi);
  wordCtx = { gi: gi, idx: idx, sa: sa, text: el.textContent.trim(), key: sa.s + ':' + sa.a, words: words };
  $('wordBig').textContent = wordCtx.text;
  placeWordSheet(el);
  $('sheetWord').hidden = false;
  wordTab('mean');
  requestAnimationFrame(() => {
    const card = $('sheetWord').querySelector('.sheet-card');
    const cr = card.getBoundingClientRect();
    const wr = el.getBoundingClientRect();
    const top = $('sheetWord').classList.contains('top');
    const pb = $('pageBody');
    if (!pb) return;
    if (!top && wr.bottom > cr.top - 10) pb.scrollTop += Math.ceil(wr.bottom - cr.top + 24);
    if (top && wr.top < cr.bottom + 10) pb.scrollTop -= Math.ceil(cr.bottom - wr.top + 24);
  });
}

function wordTab(which) {
  document.querySelectorAll('#wordTabs .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.wtab === which));
  const b = $('wordBody');
  b.innerHTML = '<p class="note">بيحمّل…</p>';
  const ctx = wordCtx;
  ayahWords(ctx.key).then((ws) => {
    if (!wordCtx || wordCtx.gi !== ctx.gi || wordCtx.idx !== ctx.idx) return;
    const mine = normText(ctx.text);
    let w = ws[ctx.idx];
    if (!w || normText(w.text_uthmani || w.text || '') !== mine) {
      w = ws.find((x) => normText(x.text_uthmani || x.text || '') === mine) || w;
    }
    if (!w) { b.innerHTML = '<p class="note">مش لاقي بيانات للكلمة دي.</p>'; return; }
    if (which === 'mean') {
      const tr = (w.transliteration && w.transliteration.text) || '';
      b.innerHTML = '<p class="note">بيجيب معنى الكلمة من تفسير الميسر…</p>';
      tafsirOf(ctx.key).then((tx) => {
        if (!wordCtx || wordCtx.gi !== ctx.gi) return;
        if (!tx) { b.innerHTML = '<p class="note">محتاج نت عشان يجيب التفسير.</p>'; return; }
        b.innerHTML = '<div class="tafsir-ar">' + markWord(tx, ctx.text) + '</div>' +
          (tr ? '<p class="note">النطق: ' + esc(tr) + '</p>' : '') +
          '<p class="note">من تفسير الميسر — التفسير للآية، والكلمة معلّمة جواه.</p>';
      });
    } else {
      const root = w.root && w.root.text ? w.root.text : '';
      const lemma = w.lemma && w.lemma.text ? w.lemma.text : '';
      b.innerHTML = (root ? '<div class="wrow"><b>الجذر</b><span>' + esc(root) + '</span></div>' : '') +
        (lemma ? '<div class="wrow"><b>المادة</b><span>' + esc(lemma) + '</span></div>' : '') +
        '<div class="wrow"><b>الكلمة</b><span>' + esc(w.text_uthmani || w.text || ctx.text) + '</span></div>' +
        (!root && !lemma ? '<p class="note">بيانات الجذر مش متاحة للكلمة دي من المصدر.</p>' : '');
    }
  }).catch(() => { b.innerHTML = '<p class="note">محتاج نت عشان يجيب بيانات الكلمة.</p>'; });
}

const tafCache = {};
async function tafsirOf(key) {
  if (tafCache[key] !== undefined) return tafCache[key];
  try {
    const r = await fetch('https://api.quran.com/api/v4/tafsirs/16/by_ayah/' + key);
    const j = await r.json();
    const t = (j.tafsir && j.tafsir.text) || '';
    tafCache[key] = t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return tafCache[key];
  } catch (e) { tafCache[key] = ''; return ''; }
}
function markWord(text, word) {
  const bare = normText(word);
  if (!bare) return esc(text);
  let out = '', i = 0;
  while (i < text.length) {
    if (text[i] === ' ') { out += ' '; i++; continue; }
    let j = i;
    while (j < text.length && text[j] !== ' ') j++;
    const chunk = text.slice(i, j);
    out += (normText(chunk) === bare) ? '<b class="hl">' + esc(chunk) + '</b>' : esc(chunk);
    i = j;
  }
  return out;
}

/* ---------------- assistant: retrieval over the text and the tafsir ---------------- */
const STOP = ['ايه','إيه','ايوه','عن','في','من','على','الى','إلى','اللي','التي','الذي','هو','هي','ما','ماذا','معنى','كلمة','الايات','الآيات','ايات','آيات','اوجد','أوجد','قولي','قول','لي','انا','أنا','اكون','أكون','فين','ذكر','ذكرت','بتتكلم','تتكلم','حول','بشأن'];

function askTokens(q) {
  return normText(q).split(/\s+/).filter((t) => t && t.length > 2 && STOP.indexOf(t) < 0);
}

function askSearch(q) {
  const toks = askTokens(q);
  if (!toks.length) return [];
  const hits = [];
  for (let i = 0; i < Q.verses.length; i++) {
    const bare = normText(Q.verses[i]);
    let score = 0;
    for (const t of toks) {
      const n = bare.split(t).length - 1;
      if (n) score += n * (t.length > 4 ? 2 : 1);
    }
    if (score > 0) hits.push({ gi: i + 1, score: score });
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, 3);
}

function askQuestion(q) {
  const log = $('askLog');
  const qEl = document.createElement('div');
  qEl.className = 'ask-q';
  qEl.textContent = q;
  log.appendChild(qEl);
  log.scrollTop = log.scrollHeight;
  const hits = askSearch(q);
  if (!hits.length) {
    const a = document.createElement('div');
    a.className = 'ask-a';
    a.innerHTML = '<p>مالقيتش آية فيها الكلمات دي. جرّب كلمة واحدة أو كلمتين من الآية نفسها، زي «الصبر» أو «الرحمة».</p>' +
      '<p class="aa-src">المساعد بيدور في نص المصحف نفسه، مش في نموذج لغوي، فمش بيألّف كلام.</p>';
    log.appendChild(a);
    log.scrollTop = Math.max(0, qEl.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 6);
    return;
  }
  hits.forEach((h) => {
    const sa = saOf(h.gi);
    const a = document.createElement('div');
    a.className = 'ask-a';
    a.innerHTML = '<div class="aa-ayah">\uFD3F' + Q.verses[h.gi - 1] + '\uFD3E</div>' +
      '<div class="aa-ref">سورة ' + Q.surahs[sa.s - 1].name + ' · الآية ' + ar(sa.a) + '</div>' +
      '<div class="aa-acts"><button class="chip-btn aa-open">افتح في المصحف</button>' +
      '<button class="chip-btn aa-taf-btn">التفسير</button></div>' +
      '<div class="aa-src">نتيجة بحث في نص المصحف.</div>';
    a.querySelector('.aa-open').onclick = () => { goVerse(h.gi); setMode('read'); hideVeil(); };
    a.querySelector('.aa-taf-btn').onclick = () => {
      const box = document.createElement('div');
      box.className = 'aa-taf';
      box.textContent = 'بيجيب التفسير…';
      a.appendChild(box);
      tafsirOf(sa.s + ':' + sa.a).then((tx) => {
        box.textContent = tx || 'التفسير محتاج نت.';
        const src = document.createElement('div');
        src.className = 'aa-src';
        src.textContent = 'تفسير الميسر';
        a.appendChild(src);
        log.scrollTop = log.scrollHeight;
      });
    };
    log.appendChild(a);
  });
  // ابدأ من أول نتيجة مش من آخرها: خلي السؤال في أعلى اللوج وأول آية تبان كاملة
  log.scrollTop = Math.max(0, qEl.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 6);
}

function esc(t) { return String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }

function playWordAudio() {
  if (!wordCtx) return;
  ayahWords(wordCtx.key).then((ws) => {
    const mine = normText(wordCtx.text);
    let w = ws[wordCtx.idx];
    if (!w || normText(w.text_uthmani || w.text || '') !== mine) {
      w = ws.find((x) => normText(x.text_uthmani || x.text || '') === mine) || w;
    }
    if (!w || !w.audio_url) { toast('الصوت مش متاح للكلمة دي'); return; }
    const a = new Audio('https://audio.qurancdn.com/' + w.audio_url);
    a.play().catch(() => toast('الصوت مش راضي يشتغل'));
  }).catch(() => toast('محتاج نت'));
}

function playWordReciter() {
  if (!wordCtx) return;
  const sa = wordCtx.sa;
  const a = new Audio(audioUrl(sa.s, sa.a));
  a.play().catch(() => toast('الصوت مش راضي يشتغل'));
}

function openSheet(id, tab) {
  if (id === 'sheetReciter' && !$('reciterList').dataset.ready) buildReciterList();
  $(id).hidden = false;
  if (id === 'sheetIndex' && tab) {
    const b = document.querySelector('#indexSeg [data-tab="' + tab + '"]');
    if (b) b.click();
  }
}
function closeSheet(id) { $(id).hidden = true; }

/* ---------------- boot ---------------- */
async function boot() {
  // deep-link helpers: ?p=100&mode=listen&theme=night
  try {
    const u = new URLSearchParams(location.search);
    if (u.get('p')) S.page = clamp(+u.get('p'), 1, 604);
    if (u.get('theme')) S.theme = u.get('theme');
    if (u.get('mode')) S.mode = u.get('mode');
    var wordDeep = u.get('word');
    var recStart = u.get('recstart');
    var askQ = u.get('askq');
    if (u.get('sheet')) setTimeout(() => openSheet('sheet' + u.get('sheet')), 600);
    if (u.get('nowelcome')) S.seen = true;
  } catch (e) {}
  if (S.boardRev !== 1) { S.theme = 'board'; S.boardRev = 1; save(); }
  applyTheme();
  try {
    await loadQuran();
  } catch (e) {
    $('pageBody').innerHTML = '<div style="padding:20px;text-align:center;font-family:var(--ui);font-size:13px;color:var(--muted)">مش عارف يحمّل نص القرآن.<br>افتح التطبيق وانت متصل بالنت أول مرة.</div>';
    return;
  }
  buildIndex();
  buildReciterList();
  fillSelects();
  wire();
  renderPage(S.page || 1, { highlight: S.sel || null, nocount: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { for (const k in fitCache) delete fitCache[k]; fitText(); });
  }
  window.addEventListener('resize', () => { for (const k in fitCache) delete fitCache[k]; fitText(); fitStage(); });
  renderHome();
  setMode(S.mode || 'home');
  if (recStart) setTimeout(function () { try { reciteStart(); } catch (e) {} }, 500);
  if (askQ) setTimeout(function () { try { askQuestion(askQ); } catch (e) {} }, 700);
  if (typeof wordDeep === 'string' && wordDeep !== null) {
    setTimeout(function () {
      const ws = document.querySelectorAll('#pageBody .w');
      const el = ws[Math.max(0, (+wordDeep || 1) - 1)];
      if (el) openWordSheet(el);
    }, 700);
  }
  if (!RECITERS.find((r) => r.d === S.reciter)) { S.reciter = RECITERS[0].d; save(); }
  if (!SR) {
    $('reciteNote').textContent = 'المتصفح ده مش بيدعم التعرّف على الكلام — التسميع شغال على كروم (أندرويد) وسفاري (آيفون).';
  }
  fillBuild();

  if (!S.seen) {
    if (S.page > 1) {
      $('btnWelcomeResume').hidden = false;
      $('btnWelcomeResume').textContent = 'كمّل من صفحة ' + ar(S.page);
    }
    openSheet('sheetWelcome');
  }

  if ('serviceWorker' in navigator && !/[?&]nosw=1/.test(location.search)) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloaded) return;
      reloaded = true;
      location.reload();
    });
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      if (reg.update) reg.update();
      setInterval(() => { if (reg.update) reg.update(); }, 60 * 60 * 1000);
    }).catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', boot);
