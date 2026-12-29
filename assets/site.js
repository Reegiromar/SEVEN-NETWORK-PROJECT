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

// Highlight the current local section without rewriting links, redirects or referral parameters.
if ('IntersectionObserver' in window) {
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    }
    const current = links.find(link => visible.has(link.hash.slice(1)));
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }, {rootMargin: '-112px 0px -30% 0px'});
  for (const a of links) observer.observe(one(a.hash));
}
