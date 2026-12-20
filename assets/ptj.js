document.getElementById('copyright-year').textContent = new Date().getFullYear();
document.getElementById('toggleFontButton').onclick = () => {
  document.body.classList.toggle('secret-font');
};

const motion = matchMedia('(prefers-reduced-motion: reduce)');
// Keep the first frame visible until playback starts.
const still = document.querySelector('.home__background-video');
const rain = document.createElement('video');
rain.className = still.className;
rain.muted = true;
rain.loop = true;
rain.playsInline = true;
rain.setAttribute('aria-hidden', 'true');
rain.style.visibility = 'hidden';
still.after(rain);
let inView = false;
function updateRain() {
  if (!inView || document.hidden || motion.matches || navigator.connection?.saveData) {
    rain.pause();
    rain.style.visibility = 'hidden';
    return;
  }
  if (rain.error || !rain.canPlayType('video/mp4; codecs="av01.0.04M.08"')) return;
  if (!rain.src) rain.src = 'assets/img/rain.mp4';
  rain.play().catch(() => { rain.style.visibility = 'hidden'; });
}
rain.onplaying = () => { rain.style.visibility = 'visible'; };
rain.onerror = () => { rain.style.visibility = 'hidden'; };
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updateRain();
}).observe(still);
motion.addEventListener('change', updateRain);
document.addEventListener('visibilitychange', updateRain);

// Reveal the actual text without reflowing lines or splitting words for screen readers.
function typeIntro(element, delay, duration) {
  const box = element.getBoundingClientRect();
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const frames = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    for (let i = 0; i < node.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rect = range.getBoundingClientRect();
      if (!rect.width) continue;
      const x = rect.right - box.left;
      const y = Math.max(0, rect.top - box.top);
      const bottom = rect.bottom - box.top;
      frames.push({clipPath:'polygon(0 0,100% 0,100% '+y+'px,'+x+'px '+y+'px,'+x+'px '+bottom+'px,0 '+bottom+'px)'});
    }
  }
  if (frames.length) element.animate(frames, {duration,delay,fill:'backwards',easing:'linear'});
}
window.addEventListener('load', async () => {
  const loader = document.getElementById('loader-wrapper');
  loader.classList.add('loader-hidden');
  if (motion.matches || location.hash || !Element.prototype.animate) return;
  await document.fonts.ready;
  typeIntro(document.querySelector('.typing'), 250, 950);
  typeIntro(document.querySelector('.typing-2'), 1200, 1700);
  const stop = () => document.querySelectorAll('.typing,.typing-2').forEach(el => el.getAnimations().forEach(a => a.cancel()));
  document.addEventListener('portfolio:language', stop);
  window.addEventListener('resize', stop, {once:true});
}, {once:true});

const theme = document.querySelector('#theme-button');
function applyTheme(dark) {
  document.body.classList.toggle('dark-theme', dark);
  theme.firstElementChild.className = 'keyline kl-' + (dark ? 'sun' : 'moon');
  theme.setAttribute('aria-pressed', String(dark));
}
applyTheme(localStorage.getItem('selected-theme') !== 'light');
theme.onclick = () => {
  const dark = !document.body.classList.contains('dark-theme');
  applyTheme(dark);
  localStorage.setItem('selected-theme', dark ? 'dark' : 'light');
};
const triggers = document.querySelectorAll('.popover > button');
function menus(active) {
  triggers.forEach(button => {
    const open = active === button;
    button.setAttribute('aria-expanded', String(open));
    button.nextElementSibling.inert = !open;
  });
}
document.addEventListener('click', event => {
  const button = event.target.closest('.popover > button');
  menus(button?.getAttribute('aria-expanded') === 'false' ? button : null);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('.popover')) menus(null);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelector('.popover > [aria-expanded=true]')?.focus();
    menus(null);
  }
});
const up = document.getElementById('scroll-up');
// Keep the fixed shortcut clear of the action row on narrow screens.
const galleries = [...document.querySelectorAll('.gallery .portfolio__container')];
function updateScrollUp() {
  const show = scrollY > 560;
  const shortcut = up.getBoundingClientRect();
  const blocked = show && galleries.some(container => {
    const bounds = container.getBoundingClientRect();
    if (bounds.right <= shortcut.left || bounds.bottom < shortcut.top) return false;
    const action = container.querySelector('.portfolio__data .button');
    if (!action) return false;
    const row = action.getBoundingClientRect();
    return row.top <= shortcut.bottom && row.bottom >= shortcut.top;
  });
  up.classList.toggle('show-scroll', show);
  up.style.visibility = blocked ? 'hidden' : '';
}
window.addEventListener('scroll', updateScrollUp, {passive:true});
window.addEventListener('resize', updateScrollUp);
up.addEventListener('transitionend', updateScrollUp);
const galleryResize = new ResizeObserver(updateScrollUp);
galleries.forEach(container => galleryResize.observe(container));

document.querySelectorAll('[aria-haspopup="dialog"]').forEach(button => {
  const modal = document.getElementById(button.getAttribute('aria-controls'));
  button.onclick = () => modal.showModal();
});

document.querySelectorAll("dialog").forEach(modal => {
  function dismiss() {
    if (motion.matches) return modal.close();
    if (modal.classList.contains('leaving')) return;
    modal.classList.add('leaving');
    setTimeout(() => { modal.close(); modal.classList.remove('leaving'); }, 165);
  }
  modal.oncancel = event => { event.preventDefault(); dismiss(); };
  modal.onclick = event => {
    if (event.target === modal || event.target.closest('.icon-action')) dismiss();
  };
});

document.querySelectorAll('details').forEach(item => {
  let animation;
  item.querySelector('summary').addEventListener('click', event => {
    if (motion.matches) return;
    event.preventDefault();
    const content = item.lastElementChild;
    const opening = animation ? animation.playbackRate < 0 : !item.open;
    if (animation) { animation.reverse(); return; }
    item.open = true;
    animation = content.animate([
      {height:'0px',opacity:0,transform:'translateY(-5px)'},
      {height:content.scrollHeight+'px',opacity:1,transform:'none'}
    ], {duration:230,easing:'ease-in-out'});
    if (!opening) animation.reverse();
    animation.onfinish = () => {
      item.open = animation.playbackRate > 0;
      animation = null;
    };
  });
});

document.querySelectorAll('.gallery').forEach(gallery => {
  const container = gallery.querySelector('.portfolio__container');
  let originals, count, jumps;
  const output = gallery.querySelector('output');
  const index = gallery.querySelector('.gallery-index');
  const isCert = !!gallery.closest("#Certifications");
  const short = ['Pix', 'Cisco', 'SecNum', 'Secours'];
  function rebuildIndex() {
    originals = [...container.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)')];
    count = originals.length;
    gallery.querySelector('.gallery-nav').hidden = index.hidden = count < 2;
    jumps = originals.map((slide, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      if (isCert) button.textContent = short[i];
      button.onclick = () => isCert ? slider.slideToLoop(i) : slider.slideTo(i);
      return button;
    });
    index.replaceChildren(...jumps);
  }
  rebuildIndex();
  gallery.querySelectorAll('.play-demo').forEach(button => {
    const video = button.closest('article').querySelector('video');
    button.onclick = () => {
      video.scrollIntoView({block:'center', behavior:motion.matches ? 'instant' : 'smooth'});
      video.focus({preventScroll:true});
      video.play().catch(() => video.focus({preventScroll:true}));
    };
  });
  let near = false;
  function refresh(swiper) {
    const current = swiper.realIndex;
    output.textContent = (current + 1) + '/' + count;
    jumps.forEach((button, i) => {
      const title = originals[i].querySelector('h3').textContent;
      if (isCert && i === 3) {
        button.textContent = document.documentElement.lang === 'en' ? 'First aid' : short[i];
      }
      button.title = title;
      button.setAttribute('aria-label', title);
      button.setAttribute('aria-current', String(current === i));
    });
    originals.forEach((slide, i) => {
      if (!isCert && !gallery.hidden && Math.abs(i-current) <= 1) {
        const cover = slide.querySelector("img.project-cover");
        if (cover) cover.loading = "eager";
      }
    });
    [...swiper.slides].forEach((slide, i) => {
      const active = i === swiper.activeIndex;
      slide.inert = !active;
      const video = slide.querySelector('video');
      if (video && (!active || !near || gallery.hidden)) video.pause();
    });
  }
  const slider = new Swiper(container, {
    loop:isCert, spaceBetween:24, speed:motion.matches ? 0 : 360,
    a11y:false, preventInteractionOnTransition:false,
    on:{init(){refresh(this);}, slideChange(){if(this.initialized)refresh(this);}}
  });
  function move(delta) {
    if (isCert) return delta > 0 ? slider.slideNext() : slider.slidePrev();
    slider.slideTo((slider.activeIndex + delta + count) % count);
  }
  gallery.querySelector('[data-label=prev]').onclick = () => move(-1);
  gallery.querySelector('[data-label=next]').onclick = () => move(1);
  gallery.addEventListener('keydown', e => {
    if (e.target.matches('video')) return;
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  });
  gallery.addEventListener('repositories', event => {
    const current = originals[slider.activeIndex];
    const wrapper = container.querySelector('.swiper-wrapper');
    wrapper.querySelectorAll('[data-repository]').forEach(node => node.remove());
    wrapper.append(...event.detail);
    rebuildIndex();
    const target = originals.findIndex(node => node === current ||
      (node.dataset.repository && node.dataset.repository === current?.dataset.repository));
    slider.update();
    slider.slideTo(Math.max(0, target), 0);
    refresh(slider);
  });
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    refresh(slider);
  }, {threshold:0.01}).observe(container);
  const resize = () => requestAnimationFrame(() => {
    if (!gallery.hidden) slider.update();
    refresh(slider);
  });
  gallery.addEventListener('originchange', resize);
  document.addEventListener('portfolio:language',resize);
  document.fonts.ready.then(resize);
});

const address = document.getElementById('mail-primary');
let copyTimer;
document.querySelectorAll('.address [data-label=copy]').forEach(copy => {
  const link = copy.closest('.address').querySelector('a');
  copy.onclick = async () => {
    clearTimeout(copyTimer);
    document.querySelectorAll('.address .kl-check').forEach(icon => icon.className = 'keyline kl-copy');
    const status = document.querySelector('.reach [role=status]');
    try {
      await navigator.clipboard.writeText(link.textContent);
      copy.firstElementChild.className = 'keyline kl-check';
      status.textContent = window.languageSystem.translateText('copied');
      copyTimer = setTimeout(() => {status.textContent = '';copy.firstElementChild.className = 'keyline kl-copy';},2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      status.textContent = 'Ctrl + C';
    }
  };
});
document.querySelector('.compose').onsubmit = event => {
  event.preventDefault();
  const field = id => document.getElementById(id).value.trim();
  const name = field('firstname') + ' ' + field('lastname');
  const body = field('message') + '\n\n' + name;
  location.href = address.href + '?subject=' + encodeURIComponent(field('subject')) + '&body=' + encodeURIComponent(body);
};
