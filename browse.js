const controls = document.querySelector('.controls');
const search = controls.querySelector('input');
const filters = [...document.querySelectorAll('[data-filter]')];
const shelves = [...document.querySelectorAll('.shelf')];
let active = 'all';
function refresh() {
  const query = search.value.trim().toLocaleLowerCase();
  let total = 0;
  for (const shelf of shelves) {
    let visible = 0;
    for (const row of shelf.querySelectorAll('.entry')) {
      row.hidden = (active !== 'all' && active !== shelf.dataset.group) || !row.textContent.toLocaleLowerCase().includes(query);
      if (!row.hidden) visible++;
    }
    shelf.hidden = visible === 0;
    total += visible;
  }
  for (const b of filters) b.setAttribute('aria-pressed', String(b.dataset.filter === active));
  document.querySelector('#matches').textContent = '显示 ' + total + ' 项';
  document.querySelector('#empty').hidden = total !== 0;
}
controls.hidden = false;
filters.forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;refresh()}));
search.addEventListener('input', refresh);
document.querySelector('#reset').addEventListener('click',()=>{active='all';search.value='';refresh();search.focus()});
refresh();
// 中文：移植本站 React Bits SpotlightCard 的局部坐标算法。 English: Port the site's SpotlightCard local-pointer algorithm.
const allowSpotlight = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
for (const card of document.querySelectorAll('.case')) {
  card.addEventListener('pointermove',event=>{
    if (!allowSpotlight.matches) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x',(event.clientX-box.left)+'px');
    card.style.setProperty('--mouse-y',(event.clientY-box.top)+'px');
  });
}
