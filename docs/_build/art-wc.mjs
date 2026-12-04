// Hand written watercolor illustrations for the site (see DESIGN.md).
// Every SVG is inline and paints with CSS custom properties, so one drawing
// works in the day studio and the night wash, and the seed pigment follows
// whatever --seed the page (or the paint tin) sets. The shared filters live in
// wcDefs(), written once per page.

// Pigments. --wc-seed is the site primary, so the paint tin re-tints the art.
const P = {
  seed: 'var(--wc-seed)',
  rose: 'var(--wc-rose)',
  gamboge: 'var(--wc-gamboge)',
  cerulean: 'var(--wc-cerulean)',
  sienna: 'var(--wc-sienna)',
  ink: 'var(--wc-ink)',
  paper: 'var(--wc-sheet)',
  cream: 'var(--wc-cream)',
  eye: '#1b2029',
  stripe: '#7a2f19',
};

/** Filters shared by every drawing: wet edges, granulation and a pencil line. */
export const wcDefs = () => `<svg class="wc-defs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
  <defs>
    <filter id="wc-wet" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="3" seed="4" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" result="shape"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="9" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.35" result="speck"/>
      <feComposite in="shape" in2="speck" operator="in" result="granular"/>
      <feMorphology in="shape" operator="erode" radius="2.2" result="inner"/>
      <feComposite in="shape" in2="inner" operator="out" result="edge"/>
      <feMerge><feMergeNode in="granular"/><feMergeNode in="edge"/><feMergeNode in="edge"/></feMerge>
    </filter>
    <filter id="wc-soft" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="11" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="26" xChannelSelector="R" yChannelSelector="G" result="shape"/>
      <feGaussianBlur in="shape" stdDeviation="3"/>
    </filter>
    <filter id="wc-line" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="1" seed="2" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>
</svg>`;

const wash = (d, fill, o = 0.7, extra = '') => `<path d="${d}" fill="${fill}" fill-opacity="${o}"${extra}/>`;

/** The hero painting: Mo under a paper umbrella in the rain, standing in a puddle. */
export function heroPainting({ title = 'Mo the red panda, painted in watercolor, holding a paper umbrella in the rain' } = {}) {
  const ribs = [130, 185, 240, 300, 360, 415, 470];
  return `<svg class="wc-painting" viewBox="0 0 600 620" width="600" height="620" role="img" aria-labelledby="wc-hero-t">
  <title id="wc-hero-t">${title}</title>
  <g class="wc-bleed" filter="url(#wc-soft)">
    <ellipse cx="300" cy="300" rx="250" ry="230" fill="${P.cerulean}" fill-opacity=".16"/>
    <ellipse cx="410" cy="160" rx="150" ry="120" fill="${P.seed}" fill-opacity=".14"/>
    <ellipse cx="170" cy="470" rx="150" ry="90" fill="${P.rose}" fill-opacity=".1"/>
  </g>
  <g class="wc-umbrella" transform="rotate(-7 300 300)">
    <g filter="url(#wc-wet)">
      ${wash('M98 230 C110 120 200 62 300 60 C400 62 490 120 502 230 C484 214 458 210 438 228 C420 210 392 208 372 228 C352 208 322 206 300 228 C278 206 248 208 228 228 C208 208 180 210 162 228 C142 210 116 214 98 230 Z', P.seed, 0.62)}
      ${wash('M300 60 C262 90 240 160 228 228 C248 208 278 206 300 228 C300 160 300 100 300 60 Z', P.seed, 0.32)}
      ${wash('M300 60 C350 84 380 150 372 228 C392 208 420 210 438 228 C430 150 380 90 300 60 Z', P.seed, 0.28)}
      ${wash('M300 60 C200 70 130 130 112 200 C140 150 210 100 300 60 Z', P.paper, 0.35)}
    </g>
    <g fill="none" stroke="${P.ink}" stroke-linecap="round" stroke-linejoin="round" filter="url(#wc-line)">
      <path d="M98 230 C110 120 200 62 300 60 C400 62 490 120 502 230" stroke-width="3.2"/>
      <path d="M98 230 C116 214 142 210 162 228 C180 210 208 208 228 228 C248 208 278 206 300 228 C322 206 352 208 372 228 C392 208 420 210 438 228 C458 210 484 214 502 230" stroke-width="2.6"/>
      ${ribs.map((x, i) => `<path d="M300 62 Q${300 + (x - 300) * 0.5} ${120 + Math.abs(i - 3) * 6} ${x === 130 ? 98 : x === 470 ? 502 : x} ${x === 130 || x === 470 ? 230 : 226}" stroke-width="1.4" stroke-opacity=".7"/>`).join('')}
      <path d="M300 60 V36" stroke-width="5"/>
      <path d="M300 226 V236" stroke-width="6"/>
    </g>
    <circle cx="300" cy="32" r="7" fill="${P.gamboge}" stroke="${P.ink}" stroke-width="2.4"/>
  </g>
  <g class="wc-mo">
    <g filter="url(#wc-wet)">
      ${wash('M392 512 C452 520 500 486 494 430 C490 392 460 380 444 396 C432 410 444 428 458 428 C470 452 452 480 400 478 Z', P.sienna, 0.72)}
      ${wash('M188 404 C176 470 170 520 178 548 L360 548 C366 520 360 466 344 404 C316 386 216 386 188 404 Z', P.gamboge, 0.75)}
      ${wash('M266 404 C262 450 264 500 270 548 L292 548 C290 500 288 450 290 404 Z', P.gamboge, 0.4)}
      ${wash('M178 260 C160 218 168 188 196 186 C222 186 236 214 238 240 Z', P.sienna, 0.8)}
      ${wash('M346 240 C350 212 366 186 392 188 C418 192 420 224 400 262 Z', P.sienna, 0.8)}
      ${wash('M160 320 C158 262 214 226 288 226 C362 226 420 262 416 322 C412 380 360 414 288 414 C214 414 162 380 160 320 Z', P.sienna, 0.97)}
      ${wash('M150 330 C140 350 150 372 172 380 C166 366 166 350 170 336 Z M426 330 C436 350 426 372 404 380 C410 366 410 350 406 336 Z', P.sienna, 0.9)}
      ${wash('M190 212 C196 222 206 234 212 244 L196 248 C186 236 184 222 190 212 Z M394 212 C388 222 378 234 372 244 L388 248 C398 236 400 222 394 212 Z', P.cream, 0.85)}
      ${wash('M222 262 C230 254 246 254 250 262 C246 270 228 270 222 262 Z M326 262 C330 254 346 254 354 262 C348 270 330 270 326 262 Z', P.cream, 0.9)}
      ${wash('M190 410 C170 430 160 452 160 470 C170 480 184 476 190 462 Z', P.gamboge, 0.85)}
      ${wash('M152 470 C150 486 166 492 176 482 C182 474 176 464 166 464 Z', P.sienna, 0.9)}
      ${wash('M206 548 C200 566 214 578 236 578 C256 578 262 566 256 548 Z', P.cerulean, 0.8)}
      ${wash('M320 548 C314 566 328 578 350 578 C370 578 376 566 370 548 Z', P.cerulean, 0.8)}
      ${wash('M338 410 C360 420 352 452 326 466 C314 470 308 458 314 450 Z', P.gamboge, 0.85)}
    </g>
    <g filter="url(#wc-line)">
      ${wash('M198 312 C196 284 222 268 246 276 C262 282 266 300 258 318 C250 338 232 348 214 342 C202 336 198 326 198 312 Z', P.cream, 0.95)}
      ${wash('M378 312 C380 284 354 268 330 276 C314 282 310 300 318 318 C326 338 344 348 362 342 C374 336 378 326 378 312 Z', P.cream, 0.95)}
      ${wash('M246 356 C258 340 318 340 330 356 C338 376 316 396 288 396 C260 396 238 376 246 356 Z', P.cream, 0.95)}
    </g>
    <g fill="none" stroke="${P.ink}" stroke-linecap="round" stroke-linejoin="round" filter="url(#wc-line)">
      <path d="M160 320 C158 262 214 226 288 226 C362 226 420 262 416 322 C412 380 360 414 288 414 C214 414 162 380 160 320 Z" stroke-width="3"/>
      <path d="M178 260 C160 218 168 188 196 186 C222 186 236 214 238 240" stroke-width="2.8"/>
      <path d="M346 240 C350 212 366 186 392 188 C418 192 420 224 400 262" stroke-width="2.8"/>
      <path d="M190 208 C198 214 210 226 214 238 M394 206 C386 214 376 226 372 238" stroke-width="2" stroke-opacity=".6"/>
      <path d="M188 404 C176 470 170 520 178 548 L360 548 C366 520 360 466 344 404" stroke-width="2.8"/>
      <path d="M392 512 C452 520 500 486 494 430 C490 392 460 380 444 396 C432 410 444 428 458 428 C470 452 452 480 400 478" stroke-width="2.6"/>
      <g stroke="${P.stripe}" stroke-opacity=".75"><path d="M468 440 l22 -10 M474 468 l22 2 M446 494 l14 16" stroke-width="9"/></g>
      <path d="M206 548 C200 566 214 578 236 578 C256 578 262 566 256 548 M320 548 C314 566 328 578 350 578 C370 578 376 566 370 548" stroke-width="2.4"/>
      <path d="M338 410 C360 420 352 452 326 466" stroke-width="2.4"/>
      <path d="M268 404 C262 450 264 500 270 548" stroke-width="1.8" stroke-opacity=".7"/>
      <path d="M200 404 C230 420 300 420 336 404" stroke-width="2.4"/>
      <path d="M190 410 C170 430 160 452 160 470 C170 480 184 476 190 462" stroke-width="2.4"/>
      <path d="M206 488 h34 v26 h-34 z" stroke-width="1.8" stroke-opacity=".6"/>
      <path d="M276 372 C282 380 294 380 300 372 M288 366 v8" stroke-width="2.6" stroke="${P.eye}"/>
    </g>
    <g fill="none" stroke="${P.ink}" stroke-linecap="round" filter="url(#wc-line)"><path d="M311 398 L321 469 C324 494 352 492 350 470" stroke-width="6"/></g>
    <g filter="url(#wc-wet)">${wash('M300 404 C318 396 338 404 336 420 C334 434 314 438 304 428 Z', P.sienna, 0.95)}</g>
    <g fill="${P.eye}"><circle cx="223" cy="450" r="4"/><circle cx="223" cy="476" r="4"/></g>
    <ellipse cx="288" cy="356" rx="13" ry="9" fill="${P.eye}"/>
    <g class="wc-eyes">
      <ellipse cx="236" cy="312" rx="13" ry="15" fill="${P.eye}"/><ellipse cx="340" cy="312" rx="13" ry="15" fill="${P.eye}"/>
      <circle cx="241" cy="306" r="4.5" fill="#fff"/><circle cx="345" cy="306" r="4.5" fill="#fff"/>
    </g>
    <g filter="url(#wc-soft)"><ellipse cx="206" cy="352" rx="16" ry="9" fill="${P.rose}" fill-opacity=".45"/><ellipse cx="370" cy="352" rx="16" ry="9" fill="${P.rose}" fill-opacity=".45"/></g>
  </g>
  <g class="wc-puddle">
    <g filter="url(#wc-wet)">${wash('M90 586 C120 566 230 560 300 562 C380 562 500 568 520 588 C500 606 380 612 300 612 C210 612 110 606 90 586 Z', P.cerulean, 0.42)}</g>
    <g fill="none" stroke="${P.ink}" stroke-opacity=".45" stroke-linecap="round" filter="url(#wc-line)">
      <ellipse class="wc-ripple" cx="150" cy="590" rx="30" ry="6" stroke-width="1.6"/>
      <ellipse class="wc-ripple r2" cx="450" cy="594" rx="34" ry="7" stroke-width="1.6"/>
    </g>
  </g>
  <g class="wc-drops" fill="${P.seed}" fill-opacity=".75">
    <path d="M70 120 c-6 10 -6 16 0 16 c6 0 6 -6 0 -16 z"/><path d="M540 300 c-6 10 -6 16 0 16 c6 0 6 -6 0 -16 z"/>
    <path d="M520 90 c-5 8 -5 13 0 13 c5 0 5 -5 0 -13 z"/><path d="M60 380 c-5 8 -5 13 0 13 c5 0 5 -5 0 -13 z"/>
  </g>
  <g class="wc-splat" fill="${P.rose}" fill-opacity=".5"><circle cx="510" cy="420" r="5"/><circle cx="524" cy="434" r="2.5"/><circle cx="90" cy="250" r="4"/><circle cx="78" cy="262" r="2"/><circle cx="470" cy="560" r="3"/></g>
</svg>`;
}

/** The paint tin: one pan per seed. Used as decoration around the real buttons. */
export function tinArt() {
  return `<svg class="wc-tin-art" viewBox="0 0 320 70" width="320" height="70" aria-hidden="true" focusable="false">
  <g filter="url(#wc-wet)"><path d="M8 12 C8 6 12 4 18 4 H302 C308 4 312 6 312 12 V58 C312 64 308 66 302 66 H18 C12 66 8 64 8 58 Z" fill="${P.ink}" fill-opacity=".08"/></g>
  <path d="M8 12 C8 6 12 4 18 4 H302 C308 4 312 6 312 12 V58 C312 64 308 66 302 66 H18 C12 66 8 64 8 58 Z" fill="none" stroke="${P.ink}" stroke-opacity=".35" stroke-width="1.5" filter="url(#wc-line)"/>
</svg>`;
}

/** Spot: a fan of swatch cards, for theming. */
export function swatchFan() {
  const cards = [
    [-26, P.cerulean], [-13, P.seed], [0, P.rose], [13, P.gamboge], [26, P.sienna],
  ];
  return `<svg class="wc-spot" viewBox="0 0 240 180" width="240" height="180" aria-hidden="true" focusable="false">
  ${cards.map(([a, c]) => `<g transform="rotate(${a} 120 168)"><rect x="98" y="30" width="44" height="136" rx="6" fill="${P.paper}" stroke="${P.ink}" stroke-opacity=".4" stroke-width="1.4"/><g filter="url(#wc-wet)"><rect x="102" y="36" width="36" height="70" rx="3" fill="${c}" fill-opacity=".7"/><rect x="102" y="70" width="36" height="36" rx="3" fill="${c}" fill-opacity=".45"/></g></g>`).join('')}
  <circle cx="120" cy="168" r="6" fill="${P.ink}"/><circle cx="120" cy="168" r="2.4" fill="${P.paper}"/>
</svg>`;
}

/** Spot: a sheet folded down the middle, day on the left and night on the right. */
export function dayNightSheet() {
  return `<svg class="wc-spot" viewBox="0 0 240 180" width="240" height="180" aria-hidden="true" focusable="false">
  <path d="M30 30 L120 20 L120 160 L30 168 Z" fill="#f4f5f1" stroke="${P.ink}" stroke-opacity=".45" stroke-width="1.4"/>
  <path d="M120 20 L210 30 L210 168 L120 160 Z" fill="#141b26" stroke="${P.ink}" stroke-opacity=".45" stroke-width="1.4"/>
  <g filter="url(#wc-wet)">
    <circle cx="72" cy="70" r="22" fill="#e9a21b" fill-opacity=".75"/>
    <path d="M38 140 C60 118 90 124 116 134 L116 158 L36 164 Z" fill="#14806a" fill-opacity=".55"/>
    <path d="M124 134 C150 122 180 118 206 138 L206 164 L124 158 Z" fill="#3fc7a3" fill-opacity=".45"/>
    <path d="M182 56 a20 20 0 1 1 -22 -20 a15 15 0 0 0 22 20 z" fill="#ffc657" fill-opacity=".9"/>
  </g>
  <g fill="#e8ebe6"><circle cx="146" cy="52" r="1.6"/><circle cx="196" cy="92" r="1.3"/><circle cx="140" cy="96" r="1.1"/></g>
  <path d="M120 20 L120 160" stroke="${P.ink}" stroke-opacity=".5" stroke-width="1.2" stroke-dasharray="3 4"/>
</svg>`;
}

/** Spot: a rain gauge filled to the brotli size, for the stats. */
export function rainGauge() {
  return `<svg class="wc-spot" viewBox="0 0 240 180" width="240" height="180" aria-hidden="true" focusable="false">
  <g filter="url(#wc-soft)"><ellipse cx="120" cy="150" rx="80" ry="18" fill="${P.cerulean}" fill-opacity=".22"/></g>
  <path d="M84 20 H156 L140 44 V150 C140 160 100 160 100 150 V44 Z" fill="${P.paper}" fill-opacity=".7" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round" filter="url(#wc-line)"/>
  <g filter="url(#wc-wet)"><path d="M102 96 C114 92 126 100 138 96 V150 C138 158 102 158 102 150 Z" fill="${P.seed}" fill-opacity=".7"/></g>
  <g stroke="${P.ink}" stroke-opacity=".6" stroke-width="1.4">${[60, 76, 92, 108, 124, 140].map((y, i) => `<path d="M100 ${y} h${i % 2 ? 8 : 14}"/>`).join('')}</g>
  <g stroke="${P.seed}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"><path d="M60 20 l-8 20 M180 30 l-8 20 M200 70 l-8 20 M44 76 l-8 20"/></g>
</svg>`;
}

/** Spot: an open stylesheet page dripping onto the paper, for no build. */
export function oneSheet() {
  return `<svg class="wc-spot" viewBox="0 0 240 180" width="240" height="180" aria-hidden="true" focusable="false">
  <path d="M66 18 H158 L182 42 V160 H66 Z" fill="${P.paper}" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round" filter="url(#wc-line)"/>
  <path d="M158 18 V42 H182" fill="none" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
  <g filter="url(#wc-wet)">
    <rect x="82" y="56" width="62" height="10" rx="4" fill="${P.seed}" fill-opacity=".7"/>
    <rect x="82" y="76" width="84" height="8" rx="4" fill="${P.rose}" fill-opacity=".5"/>
    <rect x="82" y="94" width="48" height="8" rx="4" fill="${P.gamboge}" fill-opacity=".6"/>
    <rect x="82" y="112" width="74" height="8" rx="4" fill="${P.cerulean}" fill-opacity=".5"/>
    <path d="M110 160 C110 172 116 176 118 176 C120 176 124 172 124 160 Z" fill="${P.seed}" fill-opacity=".6"/>
  </g>
</svg>`;
}

/** The 404 puddle: an empty paper with only a reflection left. */
export function puddle() {
  return `<svg class="wc-spot wc-spot-lg" viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="An empty puddle where the page should be">
  <g filter="url(#wc-wet)"><path d="M30 130 C60 104 140 100 170 102 C230 104 290 112 296 134 C290 158 220 170 160 170 C90 170 34 160 30 130 Z" fill="${P.cerulean}" fill-opacity=".45"/></g>
  <g fill="none" stroke="${P.ink}" stroke-opacity=".5" stroke-linecap="round" filter="url(#wc-line)"><ellipse cx="160" cy="136" rx="40" ry="9" stroke-width="1.8"/><ellipse cx="160" cy="136" rx="76" ry="17" stroke-width="1.2"/></g>
  <g fill="${P.seed}" fill-opacity=".75"><path d="M160 30 c-9 15 -9 24 0 24 c9 0 9 -9 0 -24 z"/></g>
  <g stroke="${P.seed}" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><path d="M90 40 l-8 20 M240 30 l-8 20 M270 70 l-8 20"/></g>
</svg>`;
}

/** A short wet stroke drawn behind highlighted words. */
export const washStroke = () =>
  `<svg class="wc-stroke-svg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g filter="url(#wc-wet)"><path d="M6 24 C40 10 120 8 180 12 C230 14 270 14 294 22 C270 34 200 34 150 32 C90 30 40 34 6 24 Z" fill="var(--wc-seed)" fill-opacity=".32"/></g></svg>`;
