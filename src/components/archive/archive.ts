const all = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));
const one = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector)!;
const tools = one('.tools');
const search = one<HTMLInputElement>('input[type=search]');
const rail = one('.rail');
const mobile = one('.mobile-years');
const railButtons = all('[data-year]');
const yearGroups = all('.year');
const modes = all('[data-mode]');
const menus = all<HTMLDetailsElement>('.filter');
const sort = one('.sort');
const url = new URL(location.href);
const params = url.searchParams;
let visible = yearGroups;
let activeYear = '';
let ascending = false;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function save(key: string, value: string) {
  if (value) params.set(key,value);
  else params.delete(key);
  history.replaceState(null,'',url);
}

function syncRail() {
  document.body.classList.toggle('browsing', tools.getBoundingClientRect().top <= 0);
  const edge = tools.offsetHeight + Math.min(140, innerHeight * .17);
  let current = visible[0];
  for (const group of visible) {
    if (group.getBoundingClientRect().top > edge) break;
    current = group;
  }
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight && scrollY > 0)
    current = visible[visible.length-1];
  const year = current?.id.slice(5) ?? '';
  if (activeYear === year) return;
  activeYear = year;
  railButtons.forEach(button => {
    if (button.dataset.year !== year) {
      button.removeAttribute('aria-current');
      return;
    }
    button.setAttribute('aria-current','true');
    const bar = button.parentElement!;
    const rect = button.getBoundingClientRect();
    const bounds = bar.getBoundingClientRect();
    if (rect.bottom > bounds.bottom || rect.top < bounds.top)
      bar.scrollTop += rect.top - bounds.top - bounds.height / 2;
    if (rect.left < bounds.left || rect.right > bounds.right)
      bar.scrollLeft += rect.left - bounds.left - bounds.width / 2;
  });
}
window.addEventListener('scroll',syncRail,{passive:true});
window.addEventListener('resize',() => { activeYear = ''; syncRail(); });
railButtons.forEach(button => button.addEventListener('click',() => {
  one('#year-'+button.dataset.year).scrollIntoView({behavior: reduced.matches ? 'instant' : 'smooth'});
}));

function changeView(mode: string) {
  const top = tools.offsetHeight;
  const anchor = all('.work:not([hidden])').find(w => w.getBoundingClientRect().bottom > top + 15);
  const scrolled = tools.getBoundingClientRect().top <= 0;
  document.body.dataset.view = mode;
  modes.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.mode === mode)));
  if (anchor && scrolled) window.scrollBy(0,anchor.getBoundingClientRect().top-top);
  syncRail();
}
modes.forEach(button => button.onclick = () => {
  changeView(button.dataset.mode!);
  save('view',button.dataset.mode!);
});

function reorder() {
  const groups = ascending ? [...yearGroups].reverse() : yearGroups;
  const results = one('.results');
  for (const group of groups) {
    const selector = '[data-year="' + group.id.slice(5) + '"]';
    const yearButton = one(selector,rail);
    rail.append(yearButton);
    mobile.append(one(selector,mobile));
    results.append(group);
    const rows = one('.collection',group);
    rows.append(...all('.work',rows).reverse());
    const ticks = one('.ticks',yearButton);
    ticks.append(...all('i',ticks).reverse());
  }
  sort.classList.toggle('ascending',ascending);
  const label = ascending ? 'Oldest first' : 'Newest first';
  one('span',sort).textContent = label;
  sort.setAttribute('aria-label',label);
}

const normalize = (s: string) => s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const keywords = new Map(all('.work').map(w => [w,normalize(w.dataset.search!)]));
function filter(resetScroll = true) {
  const terms = normalize(search.value.trim()).split(/\s+/);
  const filters = menus.map(menu => {
    const selected = all('[data-value]',menu).find(option => option.dataset.value === params.get(menu.dataset.key!))
      ?? one('[data-value]',menu);
    menu.classList.toggle('active', !!selected.dataset.value);
    one('.label',menu).textContent = selected.textContent!.trim();
    if (menu.dataset.key === 'topic') one('.dots',menu).dataset.topic = selected.dataset.value;
    all('[data-value]',menu).forEach(option => option.setAttribute('aria-pressed', String(selected === option)));
    return {key: menu.dataset.key!, value: selected.dataset.value};
  });
  let count = 0;
  keywords.forEach((text,w) => {
    w.hidden = !terms.every(term => text.includes(term)) ||
      filters.some(f => f.value && w.dataset[f.key] !== f.value);
    if (!w.hidden) count++;
  });
  all('[data-for]').forEach(tick => tick.hidden = document.getElementById(tick.dataset.for!)!.hidden);
  visible = all('.year').filter(group => {
    const n = all('.work:not([hidden])',group).length;
    one('.year-label span',group).textContent = n + (n === 1 ? ' work' : ' works');
    group.hidden = n === 0;
    return n > 0;
  });
  railButtons.forEach(button => button.hidden = one('#year-'+button.dataset.year).hidden);
  one('.empty').hidden = count > 0;
  one('aside').hidden = mobile.hidden = !count;
  one('[role=status]').textContent = count === 1 ? '1 work' : count + ' works';
  if (resetScroll && tools.getBoundingClientRect().top <= 0)
    window.scrollTo(0,one('.heading').getBoundingClientRect().bottom + scrollY);
  activeYear = '';
  syncRail();
}

search.value = params.get('q') ?? '';
ascending = params.get('sort') === 'oldest';
if (ascending) reorder();
filter(false);
const view = modes.find(m => m.dataset.mode === params.get('view'));
if (view) changeView(view.dataset.mode!);
search.oninput = () => { save('q',search.value); filter(); };
sort.onclick = () => {
  ascending = !ascending;
  save('sort',ascending ? 'oldest' : '');
  reorder();
  filter();
};
menus.forEach(menu => all('[data-value]',menu).forEach(option => {
  option.onclick = () => {
    save(menu.dataset.key!,option.dataset.value!);
    menu.open = false;
    one('summary',menu).focus({preventScroll:true});
    filter();
  };
}));
one('[data-reset]').onclick = () => {
  search.value = '';
  for (const key of ['topic','format','q']) save(key,'');
  filter();
  search.focus();
};
document.addEventListener('click', e => {
  menus.forEach(menu => { if (!menu.contains(e.target as Node)) menu.open = false; });
});
document.addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') menus.forEach(menu => {
    if (!menu.open) return;
    menu.open = false;
    one('summary',menu).focus();
  });
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && e.target !== search) {
    e.preventDefault();
    search.focus();
  }
});

const dialogs = new Map<string, HTMLDialogElement>();

function syncDialog() {
  url.search = location.search;
  const id = params.get('work');
  const next = id ? dialogs.get(id) : undefined;
  const current = document.querySelector<HTMLDialogElement>('dialog[open]');
  if (current && current !== next) current.close();
  if (next && !next.open) {
    next.showModal();
    next.scrollTop = 0;
  } else if (id && !next) {
    save('work','');
  }
}

all('.work').forEach(work => {
  const id = work.id.slice('work-'.length);
  const dialog = one<HTMLDialogElement>('dialog',work);
  dialogs.set(id, dialog);
  const show = () => {
    if (dialog.open) return;
    params.set('work', id);
    history.pushState({ archiveDialog: true }, '', url);
    syncDialog();
  };
  all('[data-open]',work).forEach(trigger => trigger.onclick = event => {
    // Modified clicks open the same dialog in another tab.
    if (trigger instanceof HTMLAnchorElement) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
    }
    show();
  });
  one('[data-close]',dialog).onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onclose = () => {
    dialog.querySelector('iframe')?.remove();
    const poster = dialog.querySelector<HTMLElement>('.player button');
    if (poster) poster.hidden = false;
    if (params.get('work') === id && !dialog.open) {
      // A link from outside the archive has no in-page history to return to.
      if (history.state?.archiveDialog) history.back();
      else save('work','');
    }
  };
  all('[data-play]',work).forEach(button => button.onclick = () => {
    show();
    const player = one('.player',dialog);
    const iframe = document.createElement('iframe');
    iframe.title = one('h3',work).textContent!;
    iframe.src = player.dataset.video + '?autoplay=1';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    one('button',player).hidden = true;
    player.append(iframe);
    player.scrollIntoView({block:'nearest'});
    iframe.focus({preventScroll:true});
  });
  const copy = work.querySelector<HTMLElement>('[data-copy]');
  if (copy) copy.onclick = async () => {
    const code = one('code',dialog);
    const status = one('span',copy);
    try {
      await navigator.clipboard.writeText(code.textContent!);
      status.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(code);
      status.textContent = 'Selected for copying';
    }
    setTimeout(() => status.textContent = 'Copy citation',2200);
  };
});

window.addEventListener('popstate', syncDialog);
const linkedId = params.get('work');
if (linkedId) dialogs.get(linkedId)?.closest('.work')?.scrollIntoView({block: 'center'});
syncDialog();
