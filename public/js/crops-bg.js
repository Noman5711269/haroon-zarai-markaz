// Haroon Zarai Markaz - Sequential Green Crops Photo & Nature Background Animation
// Replaces white page wallpapers across Website, Admin, and Customer Portals
// with sequential animated green crop scenes starting with the uploaded crop photo.
(function () {
  'use strict';

  function buildSwayingForegroundBlades() {
    const blades = [];
    for (let i = 0; i < 18; i++) {
      const x = 20 + i * 68;
      const h = 58 + (i % 3) * 26;
      const delay = (i * 0.24).toFixed(2);
      blades.push(
        `<path class="hzm-sway-stalk" style="transform-origin:${x}px 140px; animation-delay:-${delay}s;" d="M${x} 140 Q${x + (i % 2 === 0 ? 12 : -12)} ${140 - h * 0.55} ${x + (i % 2 === 0 ? 4 : -4)} ${140 - h}" stroke="rgba(22, 163, 74, 0.42)" stroke-width="3" fill="none" stroke-linecap="round"/>`
      );
    }
    return `<svg viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice" class="hzm-fg-blades-svg">${blades.join('')}</svg>`;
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
    return icons
      .map(
        (it) =>
          `<i class="fa-solid ${it.cls} hzm-crop-mote" style="left:${it.left}; font-size:${it.size}; animation-duration:${it.dur}; animation-delay:${it.delay};"></i>`
      )
      .join('');
  }

  function initGreenCropsWallpaper() {
    if (document.getElementById('hzm-crops-wallpaper')) return;

    const wrapper = document.createElement('div');
    wrapper.id = 'hzm-crops-wallpaper';
    wrapper.setAttribute('aria-hidden', 'true');

    // Slide 1 uses the user's uploaded crop photo, followed sequentially by distinct green crops
    const slides = [
      { id: 'uploaded-crop', src: '/images/crop-bg-main.avif?v=1', anim: 'hzm-kenburns-1', fallback: '/images/crop-wheat.jpg?v=1' },
      { id: 'wheat', src: '/images/crop-wheat.jpg?v=1', anim: 'hzm-kenburns-2', fallback: '/images/crop-rice.jpg?v=1' },
      { id: 'rice', src: '/images/crop-rice.jpg?v=1', anim: 'hzm-kenburns-3', fallback: '/images/crop-maize.jpg?v=1' },
      { id: 'maize', src: '/images/crop-maize.jpg?v=1', anim: 'hzm-kenburns-4', fallback: '/images/crop-wheat.jpg?v=1' }
    ];

    wrapper.innerHTML = `
      ${slides
        .map(
          (s, idx) => `
        <div class="hzm-crop-scene hzm-photo-slide ${idx === 0 ? 'is-active' : ''}" data-crop-scene="${s.id}">
          <img
            src="${s.src}"
            alt=""
            class="hzm-crop-photo-img ${s.anim}"
            onerror="if(this.dataset.fbDone)return;this.dataset.fbDone='1';this.src='${s.fallback}';"
          >
          <div class="hzm-crop-photo-tint"></div>
        </div>`
        )
        .join('')}
      <div class="hzm-crops-sunbeam"></div>
      <div class="hzm-crops-motes">${buildFloatingLeavesHtml()}</div>
      <div class="hzm-fg-blades-wrap">${buildSwayingForegroundBlades()}</div>
    `;

    document.body.prepend(wrapper);
    document.body.classList.add('hzm-crops-active');

    const sceneEls = Array.from(wrapper.querySelectorAll('.hzm-crop-scene'));
    let activeIdx = 0;

    setInterval(() => {
      if (document.hidden || sceneEls.length < 2) return;
      const nextIdx = (activeIdx + 1) % sceneEls.length;
      sceneEls[activeIdx].classList.remove('is-active');
      sceneEls[nextIdx].classList.add('is-active');
      activeIdx = nextIdx;
    }, 6000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGreenCropsWallpaper);
  } else {
    initGreenCropsWallpaper();
  }
})();
