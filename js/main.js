// Progressive enhancement only: every section is readable without this file.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 900px)');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // 0..1 progress of el scrolling past: 0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom.
  const through = (el) => {
    const r = el.getBoundingClientRect();
    const span = r.height - innerHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : (r.top < 0 ? 1 : 0);
  };

  // Real section sizes are needed before an anchor jump (see content-visibility in style.css).
  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) document.documentElement.classList.add('cv-off');
  });

  // ---- Act I: clone each step's figure into the sticky stage (used on desktop) ----
  const stage = $('.stage');
  const steps = $$('.step');
  steps.forEach((s) => stage.append(s.querySelector('figure').cloneNode(true)));
  const stageFigs = $$('figure', stage);
  stageFigs.forEach((f) => $$('a', f).forEach((a) => (a.tabIndex = -1))); // stage is aria-hidden duplicate
  const activate = (i) => {
    steps.forEach((s, j) => s.classList.toggle('is-active', i === j));
    stageFigs.forEach((f, j) => f.classList.toggle('is-active', i === j));
  };
  activate(0);
  const stepIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && activate(steps.indexOf(e.target)));
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => stepIO.observe(s));

  // ---- One-shot reveals (Cave arc, dragon line, paragraphs) ----
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.35 });
  $$('.cave, .dragon').forEach((el) => revealIO.observe(el));
  if (!reduced) {
    $$('main .col-main > p, .pullquote, .central, .split-side, .final').forEach((el) => {
      el.classList.add('reveal');
      revealIO.observe(el);
    });
  }

  // ---- Nav: highlight current section, switch to the digital palette after the hinge ----
  const links = $$('.topbar a');
  const topbar = $('.topbar');
  const digital = new Set(['transhumanism', 'copy', 'access', 'myth']);
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      links.forEach((a) => a.setAttribute('aria-current', a.hash === '#' + id ? 'true' : 'false'));
      topbar.classList.toggle('is-digital', digital.has(id));
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  links.forEach((a) => navIO.observe($(a.hash)));

  // ---- Timeline: horizontal scroll on wide screens with motion allowed ----
  const tl = $('#timeline');
  const track = $('.tl-track', tl);
  let tlMax = 0;
  const layoutTimeline = () => {
    const on = wide.matches && !reduced;
    tl.classList.toggle('is-horizontal', on);
    if (!on) { tl.style.removeProperty('--tl-height'); return; }
    tlMax = Math.max(0, track.scrollWidth - innerWidth);
    tl.style.setProperty('--tl-height', `${innerHeight + tlMax}px`);
  };
  layoutTimeline();
  wide.addEventListener('change', layoutTimeline);
  addEventListener('resize', layoutTimeline);

  // ---- Scroll-linked values, batched per frame ----
  const bar = $('.progress');
  const tablet = $('.tablet');
  const hero = $('.hero');
  const journey = $('.journey');
  const journeySvg = $('svg', journey);
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const doc = document.documentElement;
    bar.style.setProperty('--progress', scrollY / Math.max(1, doc.scrollHeight - innerHeight));
    if (reduced) return;
    // hero: wedges resolve to binary over roughly half the hero of scrolling
    tablet.style.setProperty('--p', Math.min(1, scrollY / (hero.offsetHeight * 0.55)).toFixed(3));
    if (tl.classList.contains('is-horizontal')) tl.style.setProperty('--tl-x', (through(tl) * tlMax).toFixed(1));
    // hero's journey: rings start drawing as the diagram enters and finish once it is fully on screen (bottom at 70% of the viewport)
    const r = journeySvg.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.3)));
    journey.style.setProperty('--draw-outer', t.toFixed(3));
    journey.style.setProperty('--draw-inner', (t * 0.48).toFixed(3));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
