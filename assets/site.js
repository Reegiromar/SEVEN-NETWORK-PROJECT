'use strict';

// Progressive enhancement. The HTML contains the content, task instructions and ordinary links.
const one = selector => document.querySelector(selector);
one('#year').textContent = String(new Date().getFullYear());

const toggle = one('#mobile-menu-btn');
const nav = one('#mobile-menu');
const compact = window.matchMedia('(max-width: 995px)');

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
      label.textContent = 'Copied';
      status.textContent = 'Full mint address copied.';
    } catch {
      label.textContent = 'Copy address';
      status.textContent = 'Automatic copy is unavailable. Select the full address and use Copy on your device.';
      mint.focus();
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(mint);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    reset = setTimeout(() => {
      label.textContent = 'Copy address';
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
      result.textContent = 'Exact match. All 44 characters match the SEVEN mint.';
    } else {
      result.dataset.state = 'different';
      result.textContent = 'No match. Check every character, capital letter and extra space.';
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

// Filter only existing text, never inject a user's query into the document.
const find = one('#find');
const groups = Array.from(document.querySelectorAll('.category'));
const notice = one('.result');
find.closest('label').hidden = false;
function filterHelp() {
  const query = find.value.trim().toLowerCase();
  const words = query.split(/\s+/);
  let total = 0;
  for (const group of groups) {
    const category = group.querySelector('h3').textContent;
    let matches = 0;
    for (const faq of group.querySelectorAll('details')) {
      const value = (category + ' ' + faq.querySelector('summary').textContent + ' ' +
                     faq.querySelector('p').textContent).toLowerCase();
      faq.hidden = !words.every(word => value.includes(word));
      if (!faq.hidden) matches++;
    }
    group.hidden = !matches;
    total += matches;
  }
  notice.textContent = !query ? '' : total ?
    total + (total === 1 ? ' question' : ' questions') : 'No results. Try “fees” or “tasks”, or contact support.';
}
find.addEventListener('input', filterHelp);
window.addEventListener('pageshow', filterHelp);

// Open the requested native disclosure on both initial and repeated footer navigation.
function openNote(hash) {
  if (hash === '#privacy' || hash === '#risk') one(hash).open = true;
}
document.querySelectorAll('a[href="#privacy"],a[href="#risk"]').forEach(a =>
  a.addEventListener('click', () => openNote(a.hash)));
window.addEventListener('hashchange', () => openNote(location.hash));
openNote(location.hash);

// Let the browser handle anchors, focus, history and reduced motion. Account for
// wrapped headers and the short landscape layout, where the masthead scrolls away.
const bar = one('.bar');
const html = document.documentElement;
const anchors = Array.from(nav.querySelectorAll('a[href^="#"]'));
const targets = Array.from(document.querySelectorAll('main section[id]')).filter(section =>
  section.id === 'chart' || anchors.some(link => link.hash === '#' + section.id));
let frame = 0;
let landing = 0;
function markCurrent() {
  frame = 0;
  let active = '';
  for (const section of targets) {
    if (section.getBoundingClientRect().top > landing + 4) break;
    active = section.id === 'chart' ? 'token' : section.id;
  }
  for (const link of anchors) {
    if (link.hash === '#' + active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
function queueMarker() {
  if (!frame) frame = requestAnimationFrame(markCurrent);
}
function measureBar() {
  const fixed = getComputedStyle(bar).position === 'sticky';
  html.style.setProperty('--bar-height', (fixed ? bar.getBoundingClientRect().height : 0) + 'px');
  landing = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
  queueMarker();
}
if ('ResizeObserver' in window) new ResizeObserver(measureBar).observe(bar);
window.addEventListener('resize',measureBar);
window.addEventListener('pageshow',measureBar);
window.addEventListener('scroll',queueMarker,{passive:true});
measureBar();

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
