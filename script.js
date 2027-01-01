/* All data is in index.html; this file adds local filtering and navigation. */
'use strict';
const filters = document.querySelector('.publication-filters');
const search = document.querySelector('#publication-search');
const year = document.querySelector('#publication-year');
const status = document.querySelector('#publication-status');
const rows = Array.from(document.querySelectorAll('.publication-row'));
const count = document.querySelector('#publication-count');
const empty = document.querySelector('#publication-empty');
const normalize = value => value.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
if (filters && search && year && status && count && rows.length) {
  const years = Array.from(new Set(rows.map(row => row.dataset.year))).sort((a, b) => Number(b) - Number(a));
  years.forEach(value => year.add(new Option(value, value)));
  const applyFilters = () => {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    rows.forEach(row => {
      const text = normalize(row.textContent);
      const matches = words.every(word => text.includes(word)) &&
        (!year.value || row.dataset.year === year.value) &&
        (!status.value || row.dataset.status === status.value);
      row.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} of ${rows.length} selected publications (from supplied CV)`;
    empty.hidden = visible !== 0;
  };
  search.addEventListener('input', applyFilters);
  year.addEventListener('change', applyFilters);
  status.addEventListener('change', applyFilters);
  document.querySelector('#reset-filters').addEventListener('click', () => {
    search.value = year.value = status.value = '';
    applyFilters();
    search.focus();
  });
  filters.hidden = false;
  applyFilters();
}
const header = document.querySelector('.site-header');
const nav = document.querySelector('.site-nav');
const toggle = document.querySelector('.menu-toggle');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.getAttribute('href')));
function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false); toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
const updateNavigation = () => {
  let current = 0;
  const line = header.getBoundingClientRect().height + 85;
  sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= line) current = index; });
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = sections.length - 1;
  links.forEach((link, index) => {
    link.classList.toggle('active', index === current);
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
let pending = false;
function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; updateNavigation(); });
}
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('load', updateNavigation);
updateNavigation();
