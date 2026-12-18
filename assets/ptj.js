window.addEventListener('load', () => {
  setTimeout(() => {
      const loader = document.getElementById('loader-wrapper');
      loader.classList.add('loader-hidden');
      loader.addEventListener('transitionend', () => {
          loader.style.display = 'none';
          document.querySelector('.typing').classList.add('start-typing');
          document.querySelector('.typing-2').classList.add('start-typing');
      });
  }, 0);

  // Charger le GIF indépendamment
  const img = new Image();
  img.src = 'assets/img/MatrixRainCodes.gif';
  img.onload = () => {
    document.querySelector('.home__background-video').src = img.src;
  };
});

const motion = matchMedia('(prefers-reduced-motion: reduce)');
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
window.addEventListener('scroll', () => up.classList.toggle('show-scroll', scrollY > 560), {passive:true});

document.querySelectorAll('.capability').forEach(button => {
  const modal = document.getElementById(button.getAttribute('aria-controls'));
  button.onclick = () => modal.showModal();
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
  const originals = [...container.querySelectorAll('.swiper-slide')];
  const count = originals.length;
  const output = gallery.querySelector('output');
  const index = gallery.querySelector('.gallery-index');
  const short = ['Pix', 'Cisco', 'ANSSI', 'PSC1'];
  const numbers = n => String(n).padStart(2, '0');
  const jumps = originals.map((slide, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    if (count === 4) button.textContent = short[i];
    button.onclick = () => slider.slideToLoop(i);
    index.append(button);
    return button;
  });
  let near = false;
  function refresh(swiper) {
    const current = swiper.realIndex;
    output.textContent = numbers(current + 1) + ' / ' + numbers(count);
    jumps.forEach((button, i) => {
      const title = originals[i].querySelector('h3').textContent;
      button.title = title;
      button.setAttribute('aria-label', title);
      button.setAttribute('aria-current', String(current === i));
    });
    [...swiper.slides].forEach((slide, i) => {
      const active = i === swiper.activeIndex;
      slide.inert = !active;
      const frame = slide.querySelector('iframe');
      if (!frame) return;
      // Preserve a warm player on either side. Reset a departing player to stop audio.
      const warm = near && Math.abs(i - swiper.activeIndex) <= 1;
      if (!warm || (!active && frame.dataset.active === 'true')) {
        frame.classList.remove('ready');
        frame.removeAttribute('src');
      }
      frame.dataset.active = String(active);
      if (warm && !frame.hasAttribute('src')) {
        frame.onload = () => { if (frame.hasAttribute('src')) frame.classList.add('ready'); };
        frame.src = frame.dataset.video;
      }
    });
  }
  const slider = new Swiper(container, {
    loop:true, autoHeight:true, spaceBetween:24, speed:motion.matches ? 0 : 360,
    a11y:false, preventInteractionOnTransition:false,
    on:{init(){refresh(this);}, slideChange(){if(this.initialized)refresh(this);}}
  });
  gallery.querySelector('[data-label=prev]').onclick = () => slider.slidePrev();
  gallery.querySelector('[data-label=next]').onclick = () => slider.slideNext();
  gallery.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') slider.slideNext();
    if (e.key === 'ArrowLeft') slider.slidePrev();
  });
  new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    refresh(slider);
  }, {rootMargin:'700px 0px'}).observe(gallery);
  const resize = () => requestAnimationFrame(() => { refresh(slider); slider.updateAutoHeight(0); });
  document.addEventListener('portfolio:language',resize);
  document.fonts.ready.then(resize);
});

const address = document.querySelector('.address a');
const copy = document.querySelector('[data-label=copy]');
copy.onclick = async () => {
  const status = document.querySelector('.reach [role=status]');
  try {
    await navigator.clipboard.writeText(address.textContent);
    copy.firstElementChild.className = 'keyline kl-check';
    status.textContent = window.languageSystem.translateText('copied');
    setTimeout(() => {status.textContent = '';copy.firstElementChild.className = 'keyline kl-copy';},2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = 'Ctrl + C';
  }
};
document.querySelector('.compose').onsubmit = event => {
  event.preventDefault();
  const field = id => document.getElementById(id).value.trim();
  const name = field('firstname') + ' ' + field('lastname');
  const body = field('message') + '\n\n' + name;
  location.href = address.href + '?subject=' + encodeURIComponent(field('subject')) + '&body=' + encodeURIComponent(body);
};
