'use strict';

// Progressive enhancement. The HTML contains the content, task instructions and ordinary links.
const langId=document.documentElement.dataset.lang;
const msg={"en":{"copy":"Copy address","copied":"Address copied","manual":"Select the full address and copy it manually.","match":"Exact match. This only confirms the address text.","mismatch":"Different. Check capitals and spaces.","tip":"Tap, hover or use arrow keys for hourly prices. Change starts at the first opening price in range. This hour can change.","loading":"Loading prices…","failed":"No verified prices. Retry or check the sources below.","delayed":"Delayed data · Last hour","last":"Update failed · Last check","checked":"Checked","current":"Current hour","hour":"Hour beginning","hourly":"Hourly SEVEN price in USD","nohist":"No prices in this range. Select a longer period."},"badini":{"copy":"ناڤونیشانی کۆپی بکە","copied":"ناڤونیشان هاتە کۆپیکرن","manual":"ناڤونیشانی هەمی هەلبژێرە و کۆپی بکە.","match":"وەک ئێکن. تەنێ نڤیسینا ناڤونیشانی پشتڕاست دکەت.","mismatch":"جودایە. پیتێن مەزن و بۆشاییان بپشکنە.","tip":"ب کرتە، ماوس یان تیران بهای ببینە. گوهۆڕین ژ ئێکەم بها دەست پێ دکەت. دەمژمێرا نوکە دگوهۆڕیت.","loading":"بها دهێنە بارکرن…","failed":"بهایێ پشتڕاستکری نینە. ژ نوو تاقی بکە یان ژێدەران ببینە.","delayed":"داتا دوا کەفتیە · دوماهی دەمژمێر","last":"نووکرن سەرنەکەفت · دوماهی پشکنین","checked":"هاتە پشکنین","current":"دەمژمێرا نوکە","hour":"دەستپێکا دەمژمێرێ","hourly":"بهایێ SEVEN هەر دەمژمێر ب دۆلار","nohist":"بها نینن. دەمەکێ درێژتر هەلبژێرە."},"sorani":{"copy":"ناونیشان کۆپی بکە","copied":"ناونیشان کۆپی کرا","manual":"هەموو ناونیشان هەڵبژێرە و کۆپی بکە.","match":"یەکسانن. تەنها دەقی ناونیشان پشتڕاست دەکاتەوە.","mismatch":"جیاوازە. پیت و بۆشایی بپشکنە.","tip":"بە کرتە، ماوس یان تیر نرخ ببینە. گۆڕان لە یەکەم نرخەوەیە. کاتژمێری ئێستا دەگۆڕێت.","loading":"نرخ باردەکرێت…","failed":"نرخی پشتڕاستکراو نییە. دووبارە تاقی بکەرەوە یان سەرچاوەکان ببینە.","delayed":"داتا دواکەوتووە · دوا کاتژمێر","last":"نوێکردنەوە سەرنەکەوت · دوا پشکنین","checked":"پشکنرا","current":"کاتژمێری ئێستا","hour":"دەستپێکی کاتژمێر","hourly":"نرخی SEVEN بە دۆلار لە کاتژمێردا","nohist":"نرخ نییە. ماوەی درێژتر هەڵبژێرە."},"ar":{"copy":"نسخ العنوان","copied":"تم النسخ","manual":"حدّد العنوان كاملاً وانسخه يدوياً.","match":"تطابق تام. يؤكد هذا نص العنوان فقط.","mismatch":"مختلف. تحقّق من حالة الأحرف والمسافات.","tip":"اضغط أو مرّر المؤشر أو استخدم الأسهم لسعر الساعة. يبدأ التغيّر من أول افتتاح للفترة. الساعة الحالية قابلة للتغيّر.","loading":"جارٍ تحميل الأسعار…","failed":"لا تتوفر أسعار موثوقة. أعد المحاولة أو راجع المصادر أدناه.","delayed":"بيانات متأخرة · آخر ساعة","last":"تعذر التحديث · آخر تحقق","checked":"تم التحقق","current":"الساعة الحالية","hour":"بداية الساعة","hourly":"سعر SEVEN بالساعة بالدولار","nohist":"لا أسعار لهذه الفترة. اختر فترة أطول."}}[langId];
const one = selector => document.querySelector(selector);
one('#year').textContent = String(new Date().getFullYear());

const toggle = one('#mobile-menu-btn');
const nav = one('#mobile-menu');
const compact = window.matchMedia('(max-width: 1050px)');

function showMenu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open && compact.matches));
  nav.hidden = compact.matches && !open;
  // Keep visitors from tapping or tabbing into a button behind the open menu.
  for (const area of document.querySelectorAll('main, footer')) {
    area.toggleAttribute('inert', compact.matches && open);
  }
}
showMenu(false);
function resizeMenu() { showMenu(false); }
window.addEventListener('pageshow', resizeMenu);
if (compact.addEventListener) compact.addEventListener('change', resizeMenu);
else compact.addListener(resizeMenu);
toggle.addEventListener('click', () => showMenu(nav.hidden));
nav.addEventListener('click', event => {
  if (event.target.closest('a')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !nav.hidden) {
    showMenu(false);
    toggle.focus();
  }
});
function closeOutside(event) {
  if (!compact.matches || nav.hidden) return;
  if (!nav.contains(event.target) && !toggle.contains(event.target)) showMenu(false);
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);

// Read the same mixed-case text visitors can see. Never read the user's clipboard.
const copy = one('#copy');
if (copy) {
  const mint = one('#ca-text');
  const status = one('#feedback');
  const label = one('#copy-text');
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(mint.textContent);
      label.textContent = msg.copied;
      status.textContent = msg.copied;
    } catch {
      label.textContent = msg.copy;
      status.textContent = msg.manual;
      mint.focus();
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(mint);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    reset = setTimeout(() => {
      label.textContent = msg.copy;
      status.textContent = '';
    }, 9000);
  });

  // Strict comparison, no case conversion, whitespace removal, persistence or network access.
  const compare = one('#compare');
  const candidate = one('#candidate');
  const result = one('#match');
  compare.hidden = false;
  function compareMint() {
    const text = candidate.value;
    const address = mint.textContent;
    if (!text) {
      result.textContent = '';
      delete result.dataset.state;
      return;
    }
    if (text === address) {
      result.dataset.state = 'match';
      result.textContent = msg.match;
    } else {
      result.dataset.state = 'different';
      result.textContent = msg.mismatch;
    }
  }
  function clearAddress() {
    candidate.value = '';
    compareMint();
  }
  candidate.addEventListener('input', compareMint);
  one('#clear').addEventListener('click', () => {
    clearAddress();
    candidate.focus();
  });
  compare.addEventListener('toggle', () => { if (!compare.open) clearAddress(); });
  window.addEventListener('pagehide', clearAddress);
}

// The video link also works as a plain MP4 when native dialogs are unavailable.
const guide = one('#guide-player');
const play = one('.guide-play');
if (guide && play && typeof guide.showModal === 'function') {
  const film = guide.querySelector('video');
  const error = guide.querySelector('.play-error');
  play.setAttribute('aria-haspopup','dialog');
  play.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    guide.showModal();
    guide.scrollTop = 0;
    if (!film.hasAttribute('src')) film.src = play.href;
    else if (film.error) film.load();
    film.play().catch(() => { if (film.error) error.hidden = false; });
  });
  film.addEventListener('error', () => { error.hidden = false; });
  film.addEventListener('playing', () => { error.hidden = true; });
  guide.querySelector('button').addEventListener('click', () => guide.close());
  guide.addEventListener('click', event => {
    if (event.target !== guide) return;
    const box = guide.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) guide.close();
  });
  guide.addEventListener('close', () => {
    film.pause();
    play.focus({preventScroll:true});
  });
}

// Snapshot values are owner-curated. Unknown metrics stay hidden. Dates and sources are mandatory.
function stats(data){
 const snapshot=one('.stats'); if(!snapshot||!data)return;
 const dateOK=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().startsWith(s)&&Date.parse(s)<=Date.now()+86400000;
 const ok=n=>Number.isSafeInteger(n)&&n>=0;
 if(dateOK(data.date)&&data.date>='2027-01-01'&&ok(data.accounts)&&ok(data.members)){
  const nums=all('.metrics strong');
  nums[0].textContent=data.accounts.toLocaleString('en-US');
  nums[1].textContent=data.members.toLocaleString('en-US');
  const stamp=one('.asof time');
  stamp.dateTime=data.date;
  stamp.textContent=new Intl.DateTimeFormat(({en:'en-GB',ar:'ar',sorani:'ckb',badini:'ckb'})[langId],{dateStyle:'medium',timeZone:'UTC'}).format(new Date(data.date));
 }
 if (!Array.isArray(data.reports))return;
 for(const row of data.reports){
  if(!row||!['active','done','sessions','played','paid','campaigns','growth'].includes(row.metric)||!dateOK(row.date)||!ok(row.count))continue;
  const item=one('[data-stat="'+row.metric+'"]');
  if(!item||!item.hidden||!row.scope||typeof row.scope[langId]!=='string'||!row.scope[langId].trim())continue;
  let target;try{target=new URL(row.source)}catch{continue}
  if(target.protocol!=='https:'||!['sevennetwork.network','t.me'].includes(target.hostname)||target.username||target.password||target.port)continue;
  if(target.hostname==='t.me'&&!/^\/SevenNetworkOfficiall\/\d+$/.test(target.pathname))continue;
  item.querySelector('strong').textContent=row.count.toLocaleString('en-US');
  item.querySelector('a').href=target.href;
  item.querySelector('a').textContent=row.scope[langId]+' · '+row.date;
  item.hidden=false;one('.reports').hidden=false;
  if(row.metric==='active')one('.nostats').hidden=true;
 }
}

// All input stays local. Legacy bookmarks retain their URL parameters on this origin.
const all=s=>Array.from(document.querySelectorAll(s));
const {page,pre}=document.documentElement.dataset;
const aliases={'seven-app':'android/',chart:'token/#chart',token:'token/#token',updates:'news/',community:'community/'};
function closeDrops(except) {
 for (const item of all('.drop[open]')) if(item!==except)item.open=false;
}
document.addEventListener('click',e=>closeDrops(e.target.closest('.drop')));
document.addEventListener('focusin',e=>closeDrops(e.target.closest('.drop')));
window.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=one('.drop[open]');if(d){d.open=false;d.querySelector('summary').focus()}}});
function legacy(){
 const key=location.hash.slice(1);
 if ((page==='home'||page==='start') && Object.hasOwn(aliases,key)){
  const url=new URL(pre+aliases[key],location.origin); url.search=location.search;
  location.replace(url.href);return;
 }
 const el=document.getElementById(key);
 if(el?.matches('details')){
  if(el.matches('.article')) {one('#find').value='';filter('all')}
  el.open=true;
  requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
 }
}
function select(selector,key,value){
 for (const btn of all(selector))btn.setAttribute('aria-pressed',String(btn.dataset[key]===value));
}
for(const b of all('[data-step]'))b.addEventListener('click',()=>{
 const step=b.dataset.step;
 select('[data-step]','step',step);
 for(const s of all('[data-shot]'))s.hidden=s.dataset.shot!==step;
 const shot=one('[data-shot]:not([hidden])');
 if(innerWidth<761 && shot.getBoundingClientRect().top>innerHeight*.68)shot.scrollIntoView({block:'start'});
});
for(const b of all('[data-kind-filter]'))b.addEventListener('click',()=>{
 const k=b.dataset.kindFilter;
 select('[data-kind-filter]','kindFilter',k);
 for(const card of all('[data-kind]'))card.hidden=k!=='all'&&k!==card.dataset.kind;
});
const search=one('#find');
const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[أآإ]/g,'ا').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u065F]/g,'');
function filter(group){
 let count=0;
 const terms=normal(search.value).trim().split(/\s+/);
 select('[data-group]','group',group);
 for(const item of all('.article,#help details')){
  const text=normal(item.textContent);
  item.hidden=(group!=='all'&&group!==item.dataset.cat)||!terms.every(w=>text.includes(w));
  if(!item.hidden)count++;
 }
 one('#help').hidden=!one('#help details:not([hidden])');
 one('.result').hidden=!!count;
}
if(search){
 search.addEventListener('input',()=>filter('all'));
 for(const b of all('[data-group]'))b.addEventListener('click',()=>filter(b.dataset.group));
 window.addEventListener('pageshow',()=>filter('all'));
}
for(const a of all('a[href]')){
 if(a.origin!==location.origin) continue;
 if(a.closest('.lang') && location.hash && document.getElementById(location.hash.slice(1))) a.hash=location.hash;
 a.addEventListener('click',()=>{if(a.href===location.href)legacy()});
}
window.addEventListener('hashchange',legacy);
legacy();
function phase(p){
 select('[data-phase]','phase',p);
 for(const c of all('[data-track]'))c.hidden=c.dataset.track!==p;
 one('#none').hidden=!!one('[data-track]:not([hidden])');
}
for(const b of all('[data-phase]'))b.addEventListener('click',()=>phase(b.dataset.phase));
// Optional GitHub-edited bulletin file. Invalid entries never replace the static content.
if (one('#posts')||page==='home'||page==='community') {
 fetch('/updates.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():[]).then(data=>{
  stats(data?.statistics);
  if(page==='community')return;
  const items=Array.isArray(data)?data:data?.updates;
  if(!Array.isArray(items))return;
  for(const item of items.slice(0,30).reverse()){
   const row=item?.[langId];
   if(!Array.isArray(row)||row.length!==2||!row.every(v=>typeof v==='string'&&v.trim())||!/^\d{4}-\d{2}-\d{2}$/.test(item.date))continue;
   const article=document.createElement('article');article.className='box';
   for(const [tag,s] of [['small',item.date],['h3',row[0]],['p',row[1]]]){
     const el=document.createElement(tag);el.textContent=s;article.appendChild(el);
   }
   if(['completed','development','planned'].includes(item.phase)){
    if(page!=='news') continue;
    article.dataset.track=item.phase;article.hidden=item.phase!==one('[data-phase][aria-pressed=true]').dataset.phase;
    one('#road-items').prepend(article);
    if(!article.hidden)one('#none').hidden=true;
   } else if(page==='home'){one('.newsfeed').replaceChildren(article)}
   else one('#posts').prepend(article);
  }
 }).catch(()=>{});
}
// A fixed event vocabulary, with no tracking IDs, URL parameters, referral codes or typed input.
const counts=Object.create(null);
function record(name){
 counts[name]=(counts[name]||0)+1;
 window.dispatchEvent(new CustomEvent('seven:metric',{detail:Object.freeze({name,page,language:langId})}));
}
window.sevenPageMetrics=()=>({...counts});
record('page_view');
function launchClick(e){
 const a=e.target.closest('a[href]');if(!a || e.defaultPrevented)return;
 if(a.href==='https://t.me/sevnnetwork_miner_bot')record('telegram_click');
 if(a.href==='https://apkpure.com/p/network.sevennetwork.app')record('apkpure_click');
}
document.addEventListener('click',launchClick);
document.addEventListener('auxclick',e=>{if(e.button===1)launchClick(e)});
