
/* ==========================================
   GIANLUCA GRECO - APP.JS
   ========================================== */

const D = window.SITO || {};
const $ = selector => document.querySelector(selector);
const pg = document.body.dataset.page || '';
const sedi = Array.isArray(D.sedi) ? D.sedi : [];
const s0 = sedi[0] || {};
const red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const el = (tag, cls, content) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (content != null) node.textContent = content;
  return node;
};

/* ==========================================
   MENU
   ========================================== */

const links = [
  ['home', 'Home', 'index.html'],
  ['chi-sono', 'Chi sono', 'chi-sono.html'],
  ['servizi', 'Servizi', 'servizi.html'],
  ['longevity', 'Longevity', 'longevity.html'],
  ['corporate', 'Corporate', 'corporate.html'],
  ['blog', 'Blog', 'blog.html'],
  ['contatti', 'Contatti', 'contatti.html']
];

const serviceLinks = [
  ['Postura e valutazione', 'postura'],
  ['Personal training', 'training'],
  ['Attività di gruppo', 'gruppo'],
  ['Psicomotricità bambini', 'bambini'],
  ['Attività in acqua', 'acqua'],
  ['Longevity e benessere', 'longevity'],
  ['Servizi complementari', 'complementari']
];

const navLinks = links.map(([key, label, href]) => {
  const active = key === pg ? ' aria-current="page"' : '';
  return `<a href="${href}"${active}>${label}</a>`;
}).join('');

const nav = links.map(([key, label, href]) => {
  const active = key === pg ? ' aria-current="page"' : '';

  if (key !== 'servizi') {
    return `<a href="${href}"${active}>${label}</a>`;
  }

  return `
    <div class="dd">
      <a href="${href}"${active}>${label}</a>
      <div class="sm">
        ${serviceLinks.map(([name, id]) =>
          `<a href="servizi.html#${id}">${name}</a>`
        ).join('')}
      </div>
    </div>
  `;
}).join('');

document.body.insertAdjacentHTML('afterbegin', `
  <header class="top">
    <div class="wrap">
      <a class="logo" href="index.html">
        <svg class="mk" viewBox="0 0 48 40" fill="none"
          stroke="#27C9F0" stroke-width="3.5" stroke-linecap="round">
          <path d="M22 8a13 13 0 1 0 0 24c5 0 8-2 10-5v-7H21"/>
          <path d="M42 12a13 13 0 0 0-14-5" stroke="#27C9F0"/>
        </svg>
        <span>
          <b>GIANLUCA GRECO</b>
          <small>POSTUROLOGIA · MOVIMENTO · LONGEVITY</small>
        </span>
      </a>

      <nav id="nv">${nav}</nav>

      <a class="btn" href="contatti.html">Prenota ora →</a>

      <button class="burger" aria-label="Apri il menu"
        aria-expanded="false" aria-controls="nv">☰</button>
    </div>
  </header>
`);

/* Menu mobile */

const burger = $('.burger');
const mobileNav = $('#nv');

if (burger && mobileNav) {
  burger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.textContent = isOpen ? '✕' : '☰';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
    });
  });
}

/* ==========================================
   HEADER E FOOTER
   ========================================== */

const address = [
  s0.indirizzo,
  [s0.cap, s0.citta].filter(Boolean).join(' ')
].filter(Boolean).join(', ');

const phone = D.telefono || '';
const email = D.email || '';

document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <div class="wrap foot">
      <div>
        <b>GIANLUCA GRECO</b>
        <p>
          Dott. Gianluca Greco<br>
          Chinesiologo Clinico | Posturologo Clinico LM-67<br>
          Esperto in Longevity
        </p>
        <p class="serif">Più capacità. Più autonomia. Più vita.</p>
      </div>

      <nav>${navLinks}</nav>

      <div>
        ${address ? `<p>${address}</p>` : ''}
        ${phone ? `<p><a href="tel:${phone}">${phone}</a></p>` : ''}
        ${email ? `<p><a href="mailto:${email}">${email}</a></p>` : ''}
        ${D.whatsapp ? `<p><a href="https://wa.me/${D.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></p>` : ''}
      </div>
    </div>

    <div class="wrap copy">
      © ${new Date().getFullYear()} Dott. Gianluca Greco
    </div>
  </footer>
`);

if (s0.citta) {
  document.title += ' a ' + s0.citta;
}

/* ==========================================
   DATI STRUTTURATI PER GOOGLE
   ========================================== */

const ld = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Dott. ' + (D.nome || 'Gianluca Greco'),
  url: D.dominio || '',
  address: {
    '@type': 'PostalAddress',
    streetAddress: s0.indirizzo || '',
    postalCode: s0.cap || '',
    addressLocality: s0.citta || '',
    addressCountry: 'IT'
  }
};

if (phone) ld.telephone = phone;
if (email) ld.email = email;

const schema = el('script');
schema.type = 'application/ld+json';
schema.textContent = JSON.stringify(ld);
document.head.append(schema);

/* ==========================================
   HEADER DINAMICO
   ========================================== */

const top = $('.top');
const hero = $('.hero');

const updateHeader = () => {
  if (top) {
    top.classList.toggle('on', window.scrollY > 40 || !hero);
  }

  if (hero && !red) {
    hero.style.setProperty('--py', window.scrollY * 0.2);
  }
};

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* ==========================================
   ANIMAZIONI DI COMPARSA
   ========================================== */

const revealElements = document.querySelectorAll('.r');

if (red || !('IntersectionObserver' in window)) {
  revealElements.forEach(node => node.classList.add('in'));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(node => observer.observe(node));
}

/* ==========================================
   DNA ANIMATO
   ========================================== */

const canvas = $('#dna');

if (canvas) {
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const light = canvas.hasAttribute('data-light');
    const count = window.innerWidth < 700 ? 450 : 1000;

    let time = 0;
    let mouse = 0.5;
    let width = 0;
    let height = 0;

    const angle = -0.38;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    const fitCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      width = canvas.clientWidth;
      height = canvas.clientHeight;

      canvas.width = width * ratio;
      canvas.height = height * ratio;

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    fitCanvas();
    window.addEventListener('resize', fitCanvas);

    window.addEventListener('pointermove', event => {
      mouse = event.clientX / window.innerWidth;
    });

    const colors = light
      ? [[20, 170, 215], [24, 70, 140], [39, 170, 210]]
      : [[39, 201, 240], [255, 255, 255], [39, 201, 240]];

    const mix = (a, b, amount) =>
      a.map((value, i) => value + (b[i] - value) * amount);

    const particles = Array.from({ length: count }, (_, i) => {
      const u = Math.random();
      const random = Math.random();

      const color = u < 0.5
        ? mix(colors[0], colors[1], u * 2)
        : mix(colors[1], colors[2], (u - 0.5) * 2);

      return {
        u,
        side: Math.random() < 0.5 ? 0 : Math.PI,
        jitter: [
          Math.random() - 0.5,
          Math.random() - 0.5,
          Math.random() - 0.5
        ],
        size: random * random * random,
        rung: i % 6 === 0,
        variation: Math.random(),
        color: color.map(Math.round)
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';

      for (const particle of particles) {
        const a = particle.u * 22 + time;
        const radius = width * 0.2 *
          (0.8 + 0.2 * Math.sin(particle.u * Math.PI));

        const spread = 8 + 34 * particle.size;

        let X;
        let Z;

        if (particle.rung) {
          X = radius * Math.cos(a) * (1 - 2 * particle.variation);
          Z = radius * Math.sin(a) * (1 - 2 * particle.variation);
        } else {
          X = radius * Math.cos(a + particle.side);
          Z = radius * Math.sin(a + particle.side);
        }

        X += particle.jitter[0] * spread;
        Z += particle.jitter[2] * spread;

        const Y = (particle.u - 0.5) * height * 1.15 +
          particle.jitter[1] * spread;

        const rotatedX = X * cos - Y * sin;
        const rotatedY = X * sin + Y * cos;

        const perspective = 640 / (640 - Z);
        const depth = (Z / radius + 1) / 2;

        const alpha = (light ? 0.5 : 0.25) + 0.5 * depth;

        ctx.fillStyle = `rgba(
          ${particle.color[0]},
          ${particle.color[1]},
          ${particle.color[2]},
          ${alpha}
        )`;

        const size = (0.9 + 2.2 * depth) *
          (particle.rung ? 0.7 : 1);

        ctx.fillRect(
          width * 0.52 + rotatedX * perspective,
          height / 2 + rotatedY * perspective,
          size,
          size
        );
      }
    };

    const animate = () => {
      time += 0.004 + Math.abs(mouse - 0.5) * 0.02;
      draw();
      window.requestAnimationFrame(animate);
    };

    if (red) {
      draw();
    } else {
      animate();
    }
  }
}

/* ==========================================
   MOVEMENT PROFILE
   Grafico dimostrativo, non dati clinici reali
   ========================================== */

const radar = $('#radar');

if (radar) {
  const labels = [
    'Forza',
    'Equilibrio',
    'Mobilità',
    'Cammino',
    'Funzionalità',
    'Controllo motorio',
    'Potenza',
    'Capacità aerobica'
  ];

  const initial = [.45, .5, .4, .55, .5, .42, .35, .48];
  const example = [.7, .72, .66, .75, .74, .68, .6, .7];

  const point = (value, index) => {
    const angle = index / 8 * Math.PI * 2 - Math.PI / 2;

    return [
      (150 + value * 110 * Math.cos(angle)).toFixed(1),
      (150 + value * 110 * Math.sin(angle)).toFixed(1)
    ];
  };

  const polygon = (values, className) =>
    `<polygon class="${className}" points="${
      values.map((value, index) => point(value, index).join(',')).join(' ')
    }"/>`;

  radar.innerHTML =
    [1, .66, .33].map(level =>
      `<polygon points="${
        labels.map((_, index) => point(level, index).join(',')).join(' ')
      }" fill="none" stroke="#B7C3CC" stroke-opacity=".3"/>`
    ).join('') +
    polygon(initial, 'pa') +
    polygon(example, 'pb') +
    labels.map((label, index) => {
      const [x, y] = point(1.3, index);

      return `<text x="${x}" y="${y}" fill="#B9CAD4"
        font-size="10" text-anchor="middle"
        dominant-baseline="middle">${label}</text>`;
    }).join('');
}

/* ==========================================
   LISTINO PREZZI
   ========================================== */

const priceContainer = $('#prezzi');

if (priceContainer && Array.isArray(D.prezzi)) {
  D.prezzi.forEach(item => {
    const row = el('div', 'prezzo');
    const info = el('div');

    info.append(el('span', '', item.nome || ''));

    if (item.dettaglio) {
      info.append(el('small', '', item.dettaglio));
    }

    row.append(
      info,
      el('b', '', item.prezzo || 'Su richiesta')
    );

    priceContainer.append(row);
  });
}

/* ==========================================
   SEDI, ORARI E CONTATTI
   ========================================== */

const locations = $('#sedi');

if (locations) {
  sedi.forEach(location => {
    const fullAddress = [
      location.indirizzo,
      [location.cap, location.citta].filter(Boolean).join(' ')
    ].filter(Boolean).join(', ');

    locations.append(
      el('h3', '', location.nome || 'Studio'),
      el('p', '', fullAddress)
    );

    if (location.note) {
      locations.append(el('p', '', location.note));
    }
  });
}

const openingHours = $('#orari');

if (openingHours && Array.isArray(D.orari)) {
  D.orari.forEach(item => {
    openingHours.append(
      el('p', '', `${item.giorni}: ${item.ore}`)
    );
  });
}

const channels = $('#canali');

if (channels) {
  const contacts = [
    [
      D.whatsapp,
      'WhatsApp',
      'https://wa.me/' + (D.whatsapp || '')
    ],
    [
      phone,
      'Chiama',
      'tel:' + phone
    ],
    [
      email,
      'Scrivi una email',
      'mailto:' + email
    ]
  ];

  contacts.forEach(([value, label, href]) => {
    if (!value) return;

    const link = el('a', 'btn soft', label);
    link.href = href;

    if (label === 'WhatsApp') {
      link.target = '_blank';
      link.rel = 'noopener';
    }

    channels.append(link);
  });
}
