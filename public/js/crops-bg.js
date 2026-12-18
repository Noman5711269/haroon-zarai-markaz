// Haroon Zarai Markaz - Sequential Green Crops Background Wallpaper Animation
// Renders 5 lush green crop field scenes that smoothly cycle one after another
// behind the Main Website, Admin Portal, and Customer Khata Portal.
(function () {
  'use strict';

  function buildWheatSceneSvg() {
    const stalks = [];
    for (let i = 0; i < 16; i++) {
      const x = 35 + i * 74;
      const h = 150 + (i % 3) * 28;
      const delay = (i * 0.22).toFixed(2);
      const yBase = 420;
      const yTop = yBase - h;
      stalks.push(`
        <g class="hzm-sway-stalk" style="transform-origin:${x}px ${yBase}px; animation-delay:-${delay}s;">
          <path d="M${x} ${yBase} Q${x + 6} ${yTop + 70} ${x + 2} ${yTop}" stroke="#15803d" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <path d="M${x + 1} ${yBase - 45} Q${x - 24} ${yBase - 85} ${x - 30} ${yBase - 110}" stroke="#22c55e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M${x + 2} ${yBase - 65} Q${x + 26} ${yBase - 105} ${x + 32} ${yBase - 128}" stroke="#16a34a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <ellipse cx="${x + 2}" cy="${yTop + 16}" rx="6.5" ry="18" fill="#22c55e"/>
          <ellipse cx="${x - 3}" cy="${yTop + 4}" rx="5" ry="13" fill="#4ade80"/>
          <ellipse cx="${x + 6}" cy="${yTop + 5}" rx="5" ry="13" fill="#16a34a"/>
          <line x1="${x + 2}" y1="${yTop - 6}" x2="${x - 3}" y2="${yTop - 24}" stroke="#4ade80" stroke-width="1.4"/>
          <line x1="${x + 2}" y1="${yTop - 6}" x2="${x + 6}" y2="${yTop - 22}" stroke="#86efac" stroke-width="1.4"/>
        </g>`);
    }
    return `
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" class="hzm-crop-svg">
        <defs>
          <linearGradient id="hzmWheatHill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#86efac" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#16a34a" stop-opacity="0.78"/>
          </linearGradient>
          <linearGradient id="hzmWheatHill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22c55e" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#14532d" stop-opacity="0.88"/>
          </linearGradient>
        </defs>
        <path d="M0 290 Q300 220 620 275 T1200 250 L1200 420 L0 420 Z" fill="url(#hzmWheatHill1)"/>
        <path d="M0 335 Q360 275 740 325 T1200 305 L1200 420 L0 420 Z" fill="url(#hzmWheatHill2)"/>
        ${stalks.join('')}
      </svg>`;
  }

  function buildRicePaddySceneSvg() {
    const tufts = [];
    for (let i = 0; i < 15; i++) {
      const x = 45 + i * 78;
      const delay = (i * 0.27).toFixed(2);
      const scale = 0.88 + (i % 3) * 0.14;
      tufts.push(`
        <g class="hzm-sway-gentle" style="transform-origin:${x}px 420px; animation-delay:-${delay}s;">
          <g transform="translate(${x}, 420) scale(${scale})">
            <path d="M0 0 Q-16 -75 -38 -125" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <path d="M0 0 Q-6 -95 -14 -155" stroke="#22c55e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <path d="M0 0 Q8 -98 16 -158" stroke="#10b981" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <path d="M0 0 Q20 -72 42 -118" stroke="#059669" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <path d="M-14 -155 Q-28 -142 -36 -118" stroke="#4ade80" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            <path d="M16 -158 Q30 -142 38 -116" stroke="#34d399" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          </g>
        </g>`);
    }
    return `
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" class="hzm-crop-svg">
        <defs>
          <linearGradient id="hzmPaddyWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6ee7b7" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#047857" stop-opacity="0.82"/>
          </linearGradient>
        </defs>
        <path d="M0 285 Q320 250 640 280 T1200 265 L1200 420 L0 420 Z" fill="#a7f3d0" fill-opacity="0.5"/>
        <path d="M0 325 Q400 300 780 328 T1200 315 L1200 420 L0 420 Z" fill="url(#hzmPaddyWater)"/>
        <path class="hzm-water-ripple" d="M60 355 Q240 347 420 355 T780 355 T1140 355" stroke="#d1fae5" stroke-width="2.2" stroke-opacity="0.65" fill="none"/>
        <path class="hzm-water-ripple" style="animation-delay:-1.8s" d="M20 385 Q220 377 440 385 T880 385 T1180 385" stroke="#a7f3d0" stroke-width="2" stroke-opacity="0.55" fill="none"/>
        ${tufts.join('')}
      </svg>`;
  }

  function buildMaizeFodderSceneSvg() {
    const plants = [];
    for (let i = 0; i < 12; i++) {
      const x = 55 + i * 98;
      const h = 185 + (i % 2) * 32;
      const yTop = 420 - h;
      const delay = (i * 0.31).toFixed(2);
      plants.push(`
        <g class="hzm-sway-wave" style="transform-origin:${x}px 420px; animation-delay:-${delay}s;">
          <rect x="${x - 3.5}" y="${yTop + 20}" width="7" height="${h - 20}" rx="3" fill="#15803d"/>
          <path d="M${x} ${yTop + 115} Q${x - 44} ${yTop + 92} ${x - 62} ${yTop + 132} Q${x - 28} ${yTop + 122} ${x} ${yTop + 130} Z" fill="#22c55e"/>
          <path d="M${x} ${yTop + 88} Q${x + 48} ${yTop + 62} ${x + 65} ${yTop + 104} Q${x + 30} ${yTop + 96} ${x} ${yTop + 104} Z" fill="#16a34a"/>
          <path d="M${x} ${yTop + 52} Q${x - 38} ${yTop + 28} ${x - 52} ${yTop + 65} Q${x - 22} ${yTop + 58} ${x} ${yTop + 66} Z" fill="#4ade80"/>
          <ellipse cx="${x + 10}" cy="${yTop + 80}" rx="6" ry="15" transform="rotate(18 ${x + 10} ${yTop + 80})" fill="#84cc16"/>
          <path d="M${x} ${yTop + 22} L${x - 12} ${yTop} M${x} ${yTop + 22} L${x} ${yTop - 6} M${x} ${yTop + 22} L${x + 12} ${yTop + 2}" stroke="#84cc16" stroke-width="2.4" stroke-linecap="round"/>
        </g>`);
    }
    return `
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" class="hzm-crop-svg">
        <path d="M0 295 Q280 235 600 285 T1200 260 L1200 420 L0 420 Z" fill="#84cc16" fill-opacity="0.32"/>
        <path d="M0 345 Q380 295 760 335 T1200 320 L1200 420 L0 420 Z" fill="#15803d" fill-opacity="0.72"/>
        ${plants.join('')}
      </svg>`;
  }

  function buildCottonSesameSceneSvg() {
    const bushes = [];
    for (let i = 0; i < 11; i++) {
      const x = 60 + i * 108;
      const delay = (i * 0.35).toFixed(2);
      const scale = 0.9 + (i % 3) * 0.12;
      bushes.push(`
        <g class="hzm-sway-breath" style="transform-origin:${x}px 420px; animation-delay:-${delay}s;">
          <g transform="translate(${x}, 420) scale(${scale})">
            <path d="M0 0 L0 -145 M0 -60 L-36 -105 M0 -85 L38 -128" stroke="#14532d" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="-38" cy="-108" r="22" fill="#16a34a" fill-opacity="0.9"/>
            <circle cx="40" cy="-130" r="24" fill="#22c55e" fill-opacity="0.9"/>
            <circle cx="0" cy="-152" r="27" fill="#15803d" fill-opacity="0.92"/>
            <circle cx="-18" cy="-132" r="18" fill="#4ade80" fill-opacity="0.82"/>
            <circle cx="20" cy="-100" r="19" fill="#16a34a" fill-opacity="0.88"/>
            <circle cx="-34" cy="-118" r="6" fill="#ecfdf5"/>
            <circle cx="38" cy="-138" r="6.5" fill="#ecfdf5"/>
            <circle cx="4" cy="-160" r="7" fill="#dcfce7"/>
          </g>
        </g>`);
    }
    return `
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" class="hzm-crop-svg">
        <path d="M0 300 Q340 245 680 290 T1200 268 L1200 420 L0 420 Z" fill="#4ade80" fill-opacity="0.38"/>
        <path d="M0 350 Q420 305 840 345 T1200 328 L1200 420 L0 420 Z" fill="#166534" fill-opacity="0.82"/>
        ${bushes.join('')}
      </svg>`;
  }

  function buildSugarcaneSproutsSceneSvg() {
    const canes = [];
    for (let i = 0; i < 14; i++) {
      const x = 42 + i * 84;
      const h = 195 + (i % 3) * 26;
      const yTop = 420 - h;
      const delay = (i * 0.24).toFixed(2);
      canes.push(`
        <g class="hzm-sway-tall" style="transform-origin:${x}px 420px; animation-delay:-${delay}s;">
          <line x1="${x}" y1="420" x2="${x + 4}" y2="${yTop + 35}" stroke="#16a34a" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="${x + 1}" y1="${yTop + 85}" x2="${x + 3}" y2="${yTop + 85}" stroke="#bbf7d0" stroke-width="2"/>
          <line x1="${x + 2}" y1="${yTop + 135}" x2="${x + 4}" y2="${yTop + 135}" stroke="#bbf7d0" stroke-width="2"/>
          <path d="M${x + 4} ${yTop + 42} Q${x - 42} ${yTop + 5} ${x - 68} ${yTop + 52}" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M${x + 4} ${yTop + 42} Q${x + 46} ${yTop + 2} ${x + 72} ${yTop + 48}" stroke="#15803d" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M${x + 4} ${yTop + 36} Q${x - 18} ${yTop - 16} ${x - 36} ${yTop + 14}" stroke="#4ade80" stroke-width="3.2" fill="none" stroke-linecap="round"/>
          <path d="M${x + 4} ${yTop + 36} Q${x + 24} ${yTop - 18} ${x + 42} ${yTop + 16}" stroke="#86efac" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        </g>`);
    }
    return `
      <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" class="hzm-crop-svg">
        <path d="M0 288 Q300 228 630 278 T1200 252 L1200 420 L0 420 Z" fill="#86efac" fill-opacity="0.45"/>
        <path d="M0 340 Q400 288 800 330 T1200 310 L1200 420 L0 420 Z" fill="#15803d" fill-opacity="0.78"/>
        ${canes.join('')}
      </svg>`;
  }

  function buildFloatingLeavesHtml() {
    const icons = [
      { left: '8%', dur: '13s', delay: '0s', size: '18px', cls: 'fa-leaf' },
      { left: '22%', dur: '16s', delay: '-4s', size: '15px', cls: 'fa-seedling' },
      { left: '38%', dur: '14s', delay: '-8s', size: '20px', cls: 'fa-wheat-awn' },
      { left: '54%', dur: '17s', delay: '-2s', size: '16px', cls: 'fa-leaf' },
      { left: '70%', dur: '15s', delay: '-6s', size: '19px', cls: 'fa-seedling' },
      { left: '86%', dur: '12.5s', delay: '-9s', size: '17px', cls: 'fa-wheat-awn' },
      { left: '94%', dur: '18s', delay: '-3s', size: '14px', cls: 'fa-leaf' }
    ];
    return icons.map(it =>
      `<i class="fa-solid ${it.cls} hzm-crop-mote" style="left:${it.left}; font-size:${it.size}; animation-duration:${it.dur}; animation-delay:${it.delay};"></i>`
    ).join('');
  }

  function initGreenCropsWallpaper() {
    if (document.getElementById('hzm-crops-wallpaper')) return;

    const wrapper = document.createElement('div');
    wrapper.id = 'hzm-crops-wallpaper';
    wrapper.setAttribute('aria-hidden', 'true');

    const scenes = [
      { id: 'wheat', theme: 'hzm-scene-theme-wheat', svg: buildWheatSceneSvg() },
      { id: 'rice', theme: 'hzm-scene-theme-rice', svg: buildRicePaddySceneSvg() },
      { id: 'maize', theme: 'hzm-scene-theme-maize', svg: buildMaizeFodderSceneSvg() },
      { id: 'cotton', theme: 'hzm-scene-theme-cotton', svg: buildCottonSesameSceneSvg() },
      { id: 'sugarcane', theme: 'hzm-scene-theme-sugarcane', svg: buildSugarcaneSproutsSceneSvg() }
    ];

    wrapper.innerHTML = `
      <div class="hzm-crops-sunbeam"></div>
      <div class="hzm-crops-motes">${buildFloatingLeavesHtml()}</div>
      ${scenes.map((s, idx) => `
        <div class="hzm-crop-scene ${s.theme} ${idx === 0 ? 'is-active' : ''}" data-crop-scene="${s.id}">
          <div class="hzm-crop-top-canopy"></div>
          <div class="hzm-crop-field-wrap">${s.svg}</div>
        </div>
      `).join('')}
    `;

    document.body.prepend(wrapper);
    document.body.classList.add('hzm-crops-active');

    const sceneEls = Array.from(wrapper.querySelectorAll('.hzm-crop-scene'));
    let activeIdx = 0;

    setInterval(() => {
      if (document.hidden) return;
      const nextIdx = (activeIdx + 1) % sceneEls.length;
      sceneEls[activeIdx].classList.remove('is-active');
      sceneEls[nextIdx].classList.add('is-active');
      activeIdx = nextIdx;
    }, 6500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGreenCropsWallpaper);
  } else {
    initGreenCropsWallpaper();
  }
})();
