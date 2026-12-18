(() => {
  'use strict';

  const CFG = window.VERONA_CONFIG;
  const MEDIA = CFG.media;
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (str = '') => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const dv = type => ` data-v="${type}"`;
  const dg = (step = 0.12, delay = 0, threshold = 0.2) => ` data-g="${step},${delay},${threshold}"`;
  const dsub = (step = 0.08, delay = 0.05) => ` data-sub="${step},${delay}"`;
  const dhero = delay => ` data-hero style="--hd:${delay}s"`;

  const PILL_CLS = "font-cormorant text-[0.68rem] tracking-[0.22em] sm:text-[0.64rem] bg-[linear-gradient(110deg,transparent_38%,rgba(255,253,248,0.85)_50%,transparent_62%)] bg-[length:260%_100%] bg-no-repeat t047-pill-shimmer uppercase inline-flex items-center justify-center rounded-full border border-[#c9af8e] px-5 py-2 text-[#8a6a46] transition-colors duration-300 hover:border-[#8a6a46] sm:px-6 sm:py-2.5";
  const HERO_SHADOW = '0 1px 12px rgba(255,252,246,0.85)';

  function renderDivider(size = 'small') {
    const cfg = size === 'tiny'
      ? { w: 'flex justify-center pt-1.5 sm:pt-2', r: 'h-auto w-[4.25rem] select-none opacity-80 sm:w-[5.5rem]' }
      : { w: 'flex justify-center pt-5 sm:pt-6', r: 'h-auto w-[6.5rem] select-none opacity-80 sm:w-[8.5rem]' };
    return `<div${dv('V')} class="${cfg.w}"><img src="${esc(MEDIA.divider)}" alt="" aria-hidden="true" loading="lazy" class="${cfg.r}" /></div>`;
  }

  function renderHeading(text, extraStyle = '') {
    return `
    <div${dg(0.16)} class="flex w-full flex-col items-center">
      <h2${dv('P')} class="font-cinzel text-center text-[1.2rem] uppercase leading-[1.6] tracking-[0.16em] text-[#8a6a46] sm:mt-8 sm:text-[0.85rem] sm:tracking-[0.42em]" style="${extraStyle}">${esc(text)}</h2>
      ${renderDivider()}
    </div>`;
  }

  function renderCover() {
    return `
    <div id="cover" role="button" tabindex="0" aria-label="Open the invitation" class="fixed inset-0 z-[60] cursor-pointer overflow-hidden bg-[#F3EDE1]" style="transition:opacity 1400ms cubic-bezier(0.22,1,0.36,1), transform 1600ms cubic-bezier(0.22,1,0.36,1)">
      <div id="stage" class="vr-stage absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <video id="lockVideo" class="mx-auto h-full w-full max-w-2xl object-cover md:object-contain" src="${esc(MEDIA.lockVideo)}" poster="${esc(MEDIA.openingPoster || MEDIA.heroPoster)}" playsinline webkit-playsinline preload="auto" muted></video>
        <div id="coverText" class="pointer-events-none absolute inset-x-0 flex flex-col items-center px-6 text-center" style="top:79%;transition:opacity .9s ease-out">
          <h2 class="vr-cover-names font-cinzel uppercase tracking-[0.14em]" style="color:#c9af8e;font-size:clamp(1.35rem, calc(var(--stage-w) * 0.056), 3rem)">${esc(CFG.hero.couple)}</h2>
          <div class="vr-cover-hint flex w-full flex-col items-center" style="margin-top:calc(var(--stage-w) * 0.012)">
            <span class="font-cormorant uppercase tracking-[0.34em] text-[#9C7A3C]" style="margin-top:calc(var(--stage-w) * 0.022);font-size:clamp(0.58rem, calc(var(--stage-w) * 0.022), 0.85rem)">${esc(CFG.cover.hint)}</span>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderHero() {
    return `
    <section class="relative h-[100svh] min-h-[34rem] w-full overflow-hidden">
      <div id="heroStage" class="vr-hero-mask absolute inset-0 overflow-hidden" style="transform:scale(1.07);transition:transform 2600ms cubic-bezier(0.22,1,0.36,1)">
        <video id="heroVideo" class="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-[1200ms]" src="${esc(MEDIA.heroVideo)}" poster="${esc(MEDIA.heroPoster)}" muted loop playsinline webkit-playsinline preload="auto"></video>
        <div id="heroPoster" class="absolute inset-0 bg-cover bg-center transition-opacity duration-[1200ms] opacity-100" style="background-image:url(${esc(MEDIA.heroPoster)})" aria-hidden="true"></div>
      </div>
      <div class="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] sm:h-[36%]" style="background:linear-gradient(to bottom, rgba(214,196,166,0) 0%, rgba(214,196,166,0.16) 46%, rgba(226,211,185,0.14) 74%, rgba(246,240,230,0) 100%)" aria-hidden="true"></div>
      <div class="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 text-center">
        <p${dhero(0.05)} class="font-cinzel text-[0.62rem] uppercase tracking-[0.34em] text-[#9C7A3C] sm:text-[0.78rem]" style="text-shadow:${HERO_SHADOW}">${esc(CFG.hero.eyebrow)}</p>
        <h1${dhero(0.2)} class="mt-4 font-new-icon tracking-[0.12em] text-[1.8rem] sm:text-3xl leading-[1.15]" style="color:#9C7A3C;text-shadow:0 1px 16px rgba(255,252,246,0.95), 0 0 36px rgba(255,252,246,0.7)">${esc(CFG.hero.couple)}</h1>
        <div${dhero(0.35)} class="mt-2 w-full max-w-[6rem] opacity-80 sm:max-w-[10rem]"><img src="${esc(MEDIA.divider)}" alt="" aria-hidden="true" class="pointer-events-none mx-auto h-auto w-full select-none" /></div>
        <p${dhero(0.5)} class="mt-2 -mr-[0.5em] mb-12 font-cormorant text-xl tracking-[0.5em] text-[#9C7A3C] sm:text-xl md:mb-2" style="text-shadow:${HERO_SHADOW}">${esc(CFG.hero.dateShort)}</p>
      </div>
    </section>`;
  }

  const SECTION_RENDERERS = {
    invitation() {
      const inv = CFG.invitation;
      const cls = {
        label: 'mt-4 block whitespace-pre-line font-cormorant uppercase tracking-widest text-[#8a6a46]',
        body: 'mx-auto mt-1 block whitespace-pre-line text-center',
        names: 'vr-invitation-names',
        with: 'vr-with-word'
      };
      const measure = { wide: 'w-[19rem]', narrow: 'w-[17rem]' };

      const invocationHtml = inv.invocation
        ? `<span${dv('E')} class="vr-invocation block">${esc(inv.invocation)}</span>`
        : '';
      const gurujiHtml = inv.guruji
        ? `<span${dv('E')} class="vr-guruji block">${esc(inv.guruji)}</span>`
        : '';
      const blessingHtml = inv.blessing
        ? `<span${dv('E')} class="vr-blessing block">${esc(inv.blessing)}</span>`
        : '';

      const linesHtml = inv.lines.map(line => {
        const anim = line.kind === 'names' ? 'P' : 'E';
        const mCls = line.kind === 'body' ? ` ${measure[line.measure || 'narrow']}` : '';
        return `<span${dv(anim)} class="${cls[line.kind] || cls.body}${mCls}">${esc(line.text)}</span>`;
      }).join('');

      return `
      <section class="mx-auto w-full max-w-[52rem] px-6 pt-8 sm:px-10 sm:pt-20">
        <div${dg(0.14)} class="flex justify-center sm:mt-8">
          <div class="max-w-[34rem] px-2 text-center font-cormorant text-[1.28rem] leading-[1.45] text-[#8b7355] sm:text-[1.3rem] sm:leading-[1.9]">
            ${invocationHtml}${gurujiHtml}${blessingHtml}${linesHtml}
          </div>
        </div>
      </section>`;
    },

    portrait() {
      return `
      <section class="flex justify-center px-6 pt-14 sm:pt-20">
        <div${dg(0.22)} class="relative aspect-[3/4] w-[8.75rem] sm:w-[10.15rem]">
          <img${dv('F')} src="${esc(MEDIA.portrait)}" alt="Ravi Mahey & Sunaina" loading="lazy" decoding="async" class="h-full w-full select-none rounded-[50%] object-cover shadow-[0_14px_40px_rgba(138,106,70,0.22)]" />
          <span${dv('O')} class="pointer-events-none absolute inset-[-0.6rem] rounded-[50%] border border-[#c9af8e]/70 sm:inset-[-0.75rem]" aria-hidden="true"></span>
        </div>
      </section>`;
    },

    scratch() {
      const s = CFG.scratch;
      return `
      <section class="mx-auto w-full max-w-[44rem] px-6 pt-12 sm:px-10 sm:pt-16">
        ${renderHeading(s.heading)}
        <div${dg(0.12, 0.05, 0.2)} class="mt-6 flex flex-col items-center text-center">
          <p${dv('E')} class="font-cormorant text-[1.05rem] italic text-[#8b7355]">${esc(s.note)}</p>
          <div${dv('F')} class="mt-6 w-full max-w-[22rem] rounded-[18px] border border-[#c9af8e]/70 p-2">
            <div id="vrScratch" class="vr-scratch relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[12px] bg-[#fdfaf4] px-5 text-center">
              <span class="font-cinzel text-[0.58rem] uppercase tracking-[0.28em] text-[#a2865c]">${esc(s.kicker)}</span>
              <span class="mt-3 font-cormorant text-[1rem] italic text-[#8b7355]">${esc(s.day)}</span>
              <span class="mt-1 font-pinyon text-[2.3rem] leading-[1.2] text-[#8a6a46]">${esc(s.date)}</span>
              <span class="mt-2 font-cinzel text-[0.58rem] uppercase tracking-[0.22em] text-[#a2865c]">${esc(s.time)}</span>
            </div>
          </div>
          <div${dv('E')} class="mt-7"><button id="vrCal" type="button" class="${PILL_CLS}">${esc(s.calendar)}</button></div>
        </div>
      </section>`;
    },

    countdown() {
      const c = CFG.countdown;
      const units = ['days', 'hours', 'minutes', 'seconds'].map((unit, idx) => `
        <div${dsub(0.08)} class="flex flex-1 flex-col items-center justify-start px-1.5 sm:px-6 ${idx ? 'border-l border-[#c9af8e]' : ''}">
          <span${dv('P')} data-unit="${unit}" class="font-cinzel text-2xl leading-none tracking-[0.08em] text-[#8a6a46] sm:text-[2.6rem]">00</span>
          <span${dv('M')} class="mt-2.5 text-center font-cinzel text-[0.52rem] uppercase leading-[1.4] tracking-[0.22em] text-[#a2865c] sm:mt-4 sm:text-[0.68rem] sm:tracking-[0.26em]">${esc(c[unit])}</span>
        </div>`).join('');

      return `
      <section class="mx-auto w-full max-w-[44rem] px-6 pt-10 sm:px-10 sm:pt-20">
        ${renderHeading(c.heading)}
        <div${dg(0.11, 0.1)} id="countdown" class="mt-7 flex items-stretch justify-center sm:mt-10">
          ${units}
        </div>
      </section>`;
    },

    interlude() {
      return `
      <section class="w-full pt-8 sm:pt-11">
        <div${dg(0, 0, 0.2)}${dv('M')} class="overflow-hidden">
          <img${dv('Z')} src="${esc(MEDIA.interlude)}" alt="" aria-hidden="true" loading="lazy" decoding="async" class="block aspect-[128/75] h-auto w-full object-cover" />
        </div>
      </section>`;
    },

    celebration() {
      const cel = CFG.celebration;
      const heroImgHtml = cel.heroImage ? `
        <div${dg(0.08, 0.04, 0.15)} class="flex w-full justify-center mt-8">
          <img${dv('F')} src="${esc(cel.heroImage)}" alt="" aria-hidden="true" loading="lazy" class="vr-venue h-auto max-w-[17rem] select-none object-contain sm:h-[11rem] sm:max-w-[22rem]" />
        </div>` : '';

      const eventsHtml = cel.events.map(ev => `
        <div${dg(0.08, 0.05, 0.1)} class="vr-event-card mithril-v3-card">
          ${ev.peacock ? `<div${dv('F')} class="vr-chonkee-peacock-stage"><span class="vr-chonkee-peacock-aura" aria-hidden="true"></span><img src="${esc(ev.peacock)}" alt="Animated Peacock Motif" loading="lazy" decoding="async" class="vr-chonkee-peacock" /></div>` : ''}
          ${ev.image ? `<div${dv('F')} class="vr-event-art-wrap"><img src="${esc(ev.image)}" alt="${esc(ev.label.replace(/\s*🙏🏼/g, ''))}" loading="lazy" decoding="async" class="vr-event-art" /></div>` : ''}
          ${ev.date ? `<p${dv('E')} class="vr-event-date">${esc(ev.date)}</p>` : ''}
          <h3${dv('P')} class="vr-event-title">${esc(ev.label)}</h3>
          ${renderDivider('tiny')}
          <p${dv('P')} class="vr-event-time">${esc(ev.time)}</p>
          <p${dv('E')} class="vr-event-venue">${esc(ev.venue)}</p>
          ${ev.address ? `<p${dv('E')} class="vr-event-address">${esc(ev.address)}</p>` : ''}
          <div${dv('E')} class="mt-4 flex justify-center sm:mt-5">
            <a href="${esc(ev.mapHref)}" target="_blank" rel="noopener noreferrer" class="${PILL_CLS}">${esc(cel.mapLabel)}</a>
          </div>
        </div>`).join('');

      return `
      <section data-section="celebration" class="mx-auto w-full max-w-[54rem] px-6 pt-2 sm:px-10 sm:pt-16">
        ${renderHeading(cel.heading)}
        ${heroImgHtml}
        <article class="vr-programme-list">
          ${eventsHtml}
        </article>
      </section>`;
    },

    peacock() {
      const pk = CFG.peacock;
      if (!pk) return '';
      return `
      <section class="vr-peacock-section">
        <div${dg(0.14, 0.06, 0.15)} class="vr-peacock-wrap">
          <img${dv('F')} src="${esc(pk.image || MEDIA.peacock)}" alt="Royal Peacock Jodi &amp; Jhoomar Crest" loading="lazy" decoding="async" class="vr-peacock-img" />
          ${pk.caption ? `<p${dv('E')} class="vr-peacock-caption">${esc(pk.caption)}</p>` : ''}
          ${renderDivider('tiny')}
        </div>
      </section>`;
    },

    gallery() {
      const g = CFG.gallery;
      if (!g || !Array.isArray(g.photos) || !g.photos.length) return '';
      const cardsHtml = g.photos.map((photo, idx) => `
        <button type="button"${dv('F')} data-gallery-idx="${idx}" class="vr-gallery-card mithril-v3-card" aria-label="${esc(photo.caption || `Moment ${idx + 1}`)}">
          <span class="vr-gallery-frame">
            <img src="${esc(photo.src)}" alt="${esc(photo.caption || `Wedding moment ${idx + 1}`)}" loading="lazy" decoding="async" class="vr-gallery-img" />
          </span>
          ${photo.caption ? `<span class="vr-gallery-caption">${esc(photo.caption)}</span>` : ''}
        </button>`).join('');

      return `
      <section data-section="gallery" class="vr-gallery-section">
        ${renderHeading(g.heading || 'Our Moments')}
        ${g.note ? `<p${dv('E')} class="vr-gallery-note">${esc(g.note)}</p>` : ''}
        <div${dg(0.1, 0.06, 0.1)} class="vr-gallery-grid">
          ${cardsHtml}
        </div>
      </section>`;
    },

    rsvpInfo() {
      const r = CFG.rsvpInfo;
      if (!r) return '';
      const phonesHtml = (r.phones || []).map(p =>
        `<a href="tel:${esc(p.tel)}" class="${PILL_CLS}">${esc(p.display)}</a>`
      ).join('');

      return `
      <section class="vr-rsvp-section">
        ${renderHeading(r.heading)}
        <div${dg(0.12, 0.08, 0.15)} class="vr-rsvp-card mithril-v3-card">
          <p${dv('P')} class="vr-rsvp-families">${esc(r.families)}</p>
          <div${dv('E')} class="vr-phone-row">${phonesHtml}</div>
          <div class="vr-compliments">
            <p${dv('E')} class="vr-compliments-label">${esc(r.complimentsLabel)}</p>
            <p${dv('E')} class="vr-compliments-text">${esc(r.complimentsText)}</p>
          </div>
        </div>
      </section>`;
    },

    closing() {
      const cl = CFG.closing;
      const scriptHtml = cl.script
        ? `<p${dv('P')} lang="${esc(cl.script.lang || 'en')}" class="vr-oneline font-amiri leading-[1.9] text-[#a2865c]">${esc(cl.script.text)}</p>`
        : '';
      const lineHtml = cl.line
        ? `<p${dv('P')} class="whitespace-pre-line font-pinyon text-[1.5rem] leading-[1.5] text-[#a2865c] sm:text-[1.85rem]">${esc(cl.line)}</p>`
        : '';

      return `
      <section class="relative w-full overflow-hidden">
        <div class="vr-closing-mask pointer-events-none absolute inset-0 bg-cover bg-bottom" style="background-image:url(${esc(MEDIA.closingCover)})" aria-hidden="true"></div>
        <div${dg(0.16, 0, 0.45)} class="relative z-10 flex min-h-[24rem] w-full flex-col items-center justify-end px-6 pt-[12svh] pb-20 text-center sm:min-h-[44rem] sm:pb-28">
          ${scriptHtml}
          ${lineHtml}
          ${renderDivider()}
          <p${dv('E')} class="mt-1 font-cormorant text-[1.2rem] tracking-[0.24em] text-[#a2865c] sm:text-[1.2rem]">${esc(cl.date)}</p>
          <div${dv('F')} class="mt-10 flex w-full justify-center sm:mt-14"><img src="${esc(MEDIA.closingKey)}" alt="" aria-hidden="true" loading="lazy" class="h-auto w-[8rem] select-none sm:w-[19rem]" /></div>
        </div>
      </section>`;
    }
  };

  const ICON_SPEAKER_OFF = '<svg viewBox="0 0 256 256" fill="currentColor" class="h-4 w-4 sm:h-[1.15rem] sm:w-[1.15rem]" aria-hidden="true"><path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55ZM245.66,149.66a8,8,0,0,1-11.32,11.32L216,142.63l-18.34,18.35a8,8,0,0,1-11.32-11.32L204.69,131.3l-18.35-18.34a8,8,0,0,1,11.32-11.32L216,120l18.34-18.34a8,8,0,0,1,11.32,11.32L227.31,131.3Z"/></svg>';
  const ICON_SPEAKER_ON = '<svg viewBox="0 0 256 256" fill="currentColor" class="h-4 w-4 sm:h-[1.15rem] sm:w-[1.15rem]" aria-hidden="true"><path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"/></svg>';

  document.title = CFG.meta.title;
  qs('#app').innerHTML = `
    <div class="t047 relative mx-auto w-full max-w-2xl overflow-x-hidden bg-[#eae3dc]">
      <div id="musicWrap" class="absolute right-5 top-5 z-[1000] transition-opacity duration-700 sm:right-8 sm:top-7 pointer-events-none opacity-0">
        <button id="musicBtn" type="button" class="flex h-9 w-9 items-center justify-center rounded-full border border-[#c9af8e]/60 bg-[#fdfaf4]/50 text-[#8b7355] backdrop-blur-[6px] transition-colors duration-500 hover:border-[#c9af8e] hover:text-[#7c5d3b] sm:h-10 sm:w-10"></button>
      </div>
      <audio id="music" src="${esc(CFG.music.src)}" preload="none"></audio>
      ${CFG.music.youtubeId ? '<div aria-hidden="true" style="position:fixed;bottom:0;right:0;width:200px;height:113px;opacity:0.001;pointer-events:none;z-index:-1;overflow:hidden"><div id="ytMusicPlayer"></div></div>' : ''}
      <div class="relative z-10">
        ${renderHero()}
        <div id="sections"></div>
      </div>
      ${renderCover()}
    </div>`;

  function collectAnimatedChildren(node) {
    const items = [];
    const walk = parent => {
      for (const child of parent.children) {
        if (child.hasAttribute('data-v') || child.hasAttribute('data-sub') || child.hasAttribute('data-g')) {
          items.push(child);
        } else {
          walk(child);
        }
      }
    };
    walk(node);
    return items;
  }

  function revealNode(el, delay) {
    el.style.setProperty('--vd', `${delay.toFixed(3)}s`);
    el.classList.add('in');
  }

  function revealGroup(root, baseDelay, step, initialOffset) {
    collectAnimatedChildren(root).forEach((child, idx) => {
      if (child.hasAttribute('data-g')) return;
      const delay = baseDelay + initialOffset + idx * step;
      if (child.hasAttribute('data-v')) revealNode(child, delay);
      if (child.hasAttribute('data-sub')) {
        const [subStep, subOffset] = child.dataset.sub.split(',').map(Number);
        revealGroup(child, delay, subStep, subOffset);
      }
    });
  }

  function observeReveals(container) {
    qsa('[data-g]', container).forEach(group => {
      const [step, offset, threshold] = group.dataset.g.split(',').map(Number);
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const tall = entry.boundingClientRect.height * threshold > window.innerHeight * 0.92;
          if (entry.isIntersecting && (entry.intersectionRatio >= threshold - 0.001 || tall)) {
            io.disconnect();
            if (group.hasAttribute('data-v')) revealNode(group, 0);
            revealGroup(group, 0, step, offset);
          }
        });
      }, { threshold: [0, threshold], rootMargin: '0px 0px -8% 0px' });
      io.observe(group);
    });
  }

  function initInteractiveWidgets(container) {
    const scratchEl = qs('#vrScratch', container);
    if (scratchEl && window.WedScratch) {
      window.WedScratch.mount(scratchEl, {
        foil: ['#c9af8e', '#efe3cc', '#b99a6c', '#e4d3b6'],
        ink: 'rgba(110,85,55,.85)',
        sparkle: 'rgba(255,252,246,.9)',
        font: '"cinzel", Georgia, serif',
        onReveal: () => window.WedShower && window.WedShower.burst({ from: scratchEl }),
        subtitle: 'the auspicious date awaits'
      });
    }

    const calBtn = qs('#vrCal', container);
    if (calBtn && window.WedCal) {
      window.WedCal.attach(calBtn, () => CFG.celebration.events.map(ev => ({
        title: `${ev.label.replace(/\s*🙏🏼/g, '')} — ${CFG.hero.couple}`,
        start: ev.startIso,
        end: ev.endIso,
        location: ev.address ? `${ev.venue}, ${ev.address}` : ev.venue,
        details: `Wedding Celebration of Ravi Mahey & Sunaina (${ev.date} at ${ev.time})`
      })), {
        heading: CFG.scratch.heading,
        note: `${CFG.scratch.day}, ${CFG.scratch.date} · ${CFG.scratch.time}`
      });
    }

    const cdEl = qs('#countdown', container);
    if (cdEl) {
      const targetMs = new Date(CFG.countdown.targetIso).getTime();
      const pad = n => String(n).padStart(2, '0');
      const cells = {};
      qsa('[data-unit]', cdEl).forEach(el => { cells[el.dataset.unit] = el; });
      const tick = () => {
        const diff = Math.max(0, targetMs - Date.now());
        cells.days.textContent = pad(Math.floor(diff / 86400000));
        cells.hours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
        cells.minutes.textContent = pad(Math.floor((diff % 3600000) / 60000));
        cells.seconds.textContent = pad(Math.floor((diff % 60000) / 1000));
      };
      tick();
      setInterval(tick, 1000);
    }

    const galleryBtns = qsa('[data-gallery-idx]', container);
    if (galleryBtns.length && CFG.gallery && Array.isArray(CFG.gallery.photos)) {
      const openLightbox = photo => {
        let lb = qs('#vrLightbox');
        if (!lb) {
          lb = document.createElement('div');
          lb.id = 'vrLightbox';
          lb.className = 'vr-lightbox';
          lb.setAttribute('role', 'dialog');
          lb.setAttribute('aria-modal', 'true');
          lb.innerHTML = `
            <div class="vr-lightbox-inner">
              <button type="button" class="vr-lightbox-close" aria-label="Close photo">&times;</button>
              <img class="vr-lightbox-img" alt="" />
              <p class="vr-lightbox-caption"></p>
            </div>`;
          document.body.appendChild(lb);
          const close = () => lb.classList.remove('is-open');
          lb.addEventListener('click', e => {
            if (e.target === lb || e.target.closest('.vr-lightbox-close')) close();
          });
          document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && lb.classList.contains('is-open')) close();
          });
        }
        const img = qs('.vr-lightbox-img', lb);
        const cap = qs('.vr-lightbox-caption', lb);
        img.src = photo.src;
        img.alt = photo.caption || 'Wedding moment';
        cap.textContent = photo.caption || '';
        cap.style.display = photo.caption ? 'block' : 'none';
        lb.classList.add('is-open');
      };

      galleryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const item = CFG.gallery.photos[Number(btn.dataset.galleryIdx)];
          if (item) openLightbox(item);
        });
      });
    }
  }

  // Music controller (YouTube IFrame API primary with local MP3 fallback)
  const musicEl = qs('#music');
  const musicBtn = qs('#musicBtn');
  const ytId = CFG.music.youtubeId || '';
  const ytStart = Number(CFG.music.youtubeStart) || 0;
  let ytPlayer = null;
  let ytReady = false;
  let ytPlaying = false;
  let ytFailed = !ytId || window.location.protocol === 'file:';
  let wantMusic = false;
  let userPaused = false;

  const isMusicPlaying = () => (!ytFailed && ytReady ? ytPlaying : !musicEl.paused);

  const syncMusicBtn = () => {
    const playing = isMusicPlaying();
    musicBtn.innerHTML = playing ? ICON_SPEAKER_ON : ICON_SPEAKER_OFF;
    musicBtn.setAttribute('aria-label', playing ? CFG.music.pauseAria : CFG.music.playAria);
  };

  const playMusic = (restart = false) => {
    wantMusic = true;
    userPaused = false;
    if (!ytFailed && ytPlayer && ytReady) {
      try {
        if (restart) ytPlayer.seekTo(ytStart, true);
        ytPlayer.unMute();
        ytPlayer.setVolume(70);
        ytPlayer.playVideo();
        return;
      } catch {}
    }
    if (ytFailed) {
      musicEl.volume = 0.5;
      musicEl.play().catch(() => {});
    }
  };

  const pauseMusic = () => {
    wantMusic = false;
    userPaused = true;
    if (!ytFailed && ytPlayer && ytReady) {
      try { ytPlayer.pauseVideo(); } catch {}
      ytPlaying = false;
      syncMusicBtn();
    }
    musicEl.pause();
  };

  const primeMusic = () => {
    if (!ytFailed && ytPlayer && ytReady) {
      try {
        ytPlayer.mute();
        ytPlayer.playVideo();
      } catch {}
      return;
    }
    if (ytFailed) {
      musicEl.play().then(() => { musicEl.pause(); musicEl.currentTime = 0; }).catch(() => {});
    }
  };

  if (!ytFailed && ytId) {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      if (!window.YT || !window.YT.Player || !qs('#ytMusicPlayer')) return;
      const origin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : undefined;
      ytPlayer = new window.YT.Player('ytMusicPlayer', {
        width: '200',
        height: '113',
        videoId: ytId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 0,
          start: ytStart,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          ...(origin ? { origin } : {})
        },
        events: {
          onReady: () => {
            ytReady = true;
            if (wantMusic && !userPaused) playMusic(true);
          },
          onStateChange: e => {
            if (!window.YT || !window.YT.PlayerState) return;
            if (e.data === window.YT.PlayerState.PLAYING) {
              ytPlaying = true;
              syncMusicBtn();
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              ytPlaying = false;
              syncMusicBtn();
            } else if (e.data === window.YT.PlayerState.ENDED) {
              wantMusic = false;
              ytPlaying = false;
              syncMusicBtn();
            }
          },
          onError: () => {
            ytFailed = true;
            ytPlaying = false;
            if (wantMusic && !userPaused) {
              musicEl.volume = 0.5;
              musicEl.play().catch(() => {});
            }
            syncMusicBtn();
          }
        }
      });
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    tag.onerror = () => {
      ytFailed = true;
      if (wantMusic && !userPaused) {
        musicEl.volume = 0.5;
        musicEl.play().catch(() => {});
      }
    };
    document.head.appendChild(tag);
  }

  musicEl.addEventListener('play', syncMusicBtn);
  musicEl.addEventListener('pause', syncMusicBtn);
  musicEl.addEventListener('ended', syncMusicBtn);
  musicBtn.addEventListener('click', () => (isMusicPlaying() ? pauseMusic() : playMusic(false)));
  syncMusicBtn();

  // Cover & Hero video stage sizing + unlock transition
  const coverEl = qs('#cover');
  const stageEl = qs('#stage');
  const lockVideo = qs('#lockVideo');
  const heroVideo = qs('#heroVideo');
  let aspect = 9 / 16;
  let openingStarted = false;
  let unlocked = false;

  document.documentElement.style.overflow = 'hidden';
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  const sizeStage = () => {
    const desktop = window.innerWidth >= 768;
    const w = desktop ? `calc(100svh * ${aspect})` : `max(100vw, calc(100svh * ${aspect}))`;
    const h = desktop ? '100svh' : `max(100svh, calc(100vw / ${aspect}))`;
    stageEl.style.width = w;
    stageEl.style.height = h;
    stageEl.style.setProperty('--stage-w', w);
  };
  lockVideo.addEventListener('loadedmetadata', () => {
    if (lockVideo.videoWidth && lockVideo.videoHeight) {
      aspect = lockVideo.videoWidth / lockVideo.videoHeight;
    }
    sizeStage();
  });
  window.addEventListener('resize', sizeStage);
  sizeStage();

  heroVideo.addEventListener('playing', () => {
    heroVideo.classList.replace('opacity-0', 'opacity-100');
    qs('#heroPoster').classList.replace('opacity-100', 'opacity-0');
  });

  function finishUnlock() {
    clearTimeout(lockVideo._openingWatchdog);
    if (unlocked) return;
    unlocked = true;
    lockVideo.pause();

    let presented = false;
    let fallback;
    const reveal = (hasFrame = false) => {
      if (presented) return;
      presented = true;
      clearTimeout(fallback);
      if (!hasFrame) {
        heroVideo.style.opacity = '0';
        const poster = qs('#heroPoster');
        if (poster) poster.style.opacity = '1';
        const showDecoded = () => {
          heroVideo.style.opacity = '1';
          if (poster) poster.style.opacity = '0';
        };
        heroVideo.addEventListener('playing', () => {
          if (heroVideo.requestVideoFrameCallback) heroVideo.requestVideoFrameCallback(showDecoded);
          else requestAnimationFrame(() => requestAnimationFrame(showDecoded));
        }, { once: true });
      }
      playMusic(true);
      window.scrollTo(0, 0);
      coverEl.style.opacity = '0';
      coverEl.style.transform = 'none';
      coverEl.style.pointerEvents = 'none';
      qs('#heroStage').style.transform = 'none';
      qs('#musicWrap').classList.remove('pointer-events-none', 'opacity-0');

      const sections = qs('#sections');
      sections.innerHTML = CFG.sections
        .filter(id => SECTION_RENDERERS[id])
        .map(id => SECTION_RENDERERS[id]())
        .join('');
      initInteractiveWidgets(sections);
      observeReveals(sections);

      setTimeout(() => qsa('[data-hero]').forEach(el => el.classList.add('in')), 250);
      setTimeout(() => {
        coverEl.remove();
        document.documentElement.style.overflow = '';
      }, 850);
    };

    fallback = setTimeout(() => reveal(false), 1800);
    heroVideo.muted = true;
    if (heroVideo.requestVideoFrameCallback) {
      heroVideo.requestVideoFrameCallback(() => reveal(true));
    } else {
      heroVideo.addEventListener('playing', () => requestAnimationFrame(() => requestAnimationFrame(() => reveal(true))), { once: true });
    }
    heroVideo.play().catch(() => reveal(false));
  }

  function startOpening() {
    if (openingStarted) return;
    openingStarted = true;
    qs('#coverText').style.opacity = '0';
    lockVideo.playbackRate = 1;
    lockVideo.muted = true;
    const dur = Number.isFinite(lockVideo.duration) ? lockVideo.duration : 8;
    lockVideo._openingWatchdog = setTimeout(finishUnlock, Math.max(9000, (dur + 4) * 1000));
    lockVideo.play().catch(finishUnlock);
    heroVideo.preload = 'auto';
    primeMusic();
  }

  coverEl.addEventListener('click', startOpening);
  coverEl.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && startOpening());
  lockVideo.addEventListener('ended', finishUnlock);
  lockVideo.addEventListener('error', () => openingStarted && finishUnlock());
  lockVideo.addEventListener('timeupdate', () => {
    if (lockVideo.duration && lockVideo.currentTime >= lockVideo.duration - 0.06) finishUnlock();
  });
})();
