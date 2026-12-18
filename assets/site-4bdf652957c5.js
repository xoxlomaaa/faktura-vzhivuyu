const materials = [
  {
    maker: 'Caparol',
    name: 'Stucco Satinato',
    image: 'satinato',
    kind: 'Матовый рисунок кельмы',
    description: 'Тонкослойная декоративная шпаклёвка Capadecor для гладких стен с матовым рисунком.',
    facts: [
      ['Тип состава', 'Полимерная дисперсия.'],
      ['Результат', 'Рисунок от движения кельмы и перекрытия мазков. На пробном выкрасе можно сравнить оттенки и направление мазков.'],
    ],
    link: 'https://www.caparol.de/en/product-range/decorative-interior-wall-techniques/capadecor-surfacing-smoothing-techniques/surfacing-techniques/capadecor-stucco-satinato',
  },
  {
    maker: 'Caparol',
    name: 'Calcino Romantico',
    image: 'calcino-romantico',
    kind: 'Эффект натурального камня',
    description: 'Минеральный состав Capadecor на гашёной извести с мраморной мукой для внутренних стен и потолков.',
    facts: [
      ['Тип состава', 'Мелкозернистое известковое покрытие.'],
      ['Результат', 'Характер обработки позволяет получить мелкопористую каменную фактуру.'],
    ],
    link: 'https://www.caparol.de/en/product-range/decorative-interior-wall-techniques/capadecor-surfacing-smoothing-techniques/smoothing-techniques/capadecor-calcino-romantico',
  },
  {
    maker: 'Decorazza',
    name: 'Stucco Veneziano',
    image: 'veneziano',
    kind: 'Полированный мрамор',
    description: 'Интерьерная венецианская штукатурка. Тонкие слои и полировка дают глубину рисунка и глянец.',
    facts: [
      ['Тип состава', 'Венецианская штукатурка на акриловой основе.'],
      ['Результат', 'Имитация полированного мрамора и других камней.'],
    ],
    link: 'https://decorazza.ru/materials/venecianskaya_shtukaturka/decorazza-stucco-veneziano/',
  },
  {
    maker: 'Decorazza',
    name: 'Travertino naturale',
    image: 'travertino-naturale',
    kind: 'Рельеф травертина',
    description: 'Известковая штукатурка для интерьера. Позволяет получить характерные поры и неровности травертина или известняка.',
    facts: [
      ['Тип состава', 'Готовая декоративная штукатурка на основе гашёной извести.'],
      ['Результат', 'Минеральная фактура с выраженным рельефом.'],
    ],
    link: 'https://decorazza.ru/materials/fakturnye_pokrytiya/decorazza-travertino-naturale/',
  },
  {
    maker: 'LINNIMAX',
    name: 'Marmorino Effekt II',
    image: 'marmorino-ii',
    kind: 'Мелкое зерно 0,2 мм',
    description: 'Интерьерная декоративная штукатурка с мелким зерном для гладких и мелкофактурных покрытий с эффектом минеральной поверхности.',
    facts: [
      ['Тип состава', 'Акриловая дисперсия с минеральными наполнителями.'],
      ['Результат', 'Тонкий рисунок камня, штукатурки или бетона. Блеск зависит от техники нанесения.'],
    ],
    link: 'https://linnimax.ru/catalog/dekorativnyy_material/linnimax_marmorino_effekt_ii/',
  },
  {
    maker: 'LINNIMAX',
    name: 'Marmorino Effekt V',
    image: 'marmorino-v',
    kind: 'Выраженный рельеф, 0,5 мм',
    description: 'Интерьерная декоративная штукатурка с более крупным зерном. Подходит для фактур, где нужен заметный рельеф.',
    facts: [
      ['Тип состава', 'Акриловая дисперсия с минеральными наполнителями.'],
      ['Результат', 'Среднезернистая или рельефная имитация камня и других минеральных поверхностей.'],
    ],
    link: 'https://linnimax.ru/catalog/dekorativnyy_material/linnimax_marmorino_effekt_v/',
  },
];

const grid = document.querySelector('#products');
const modal = document.querySelector('#product-dialog');
const details = document.querySelector('#product-content');
let opener = null;

function renderCard(material) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'product';
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', `${material.maker} ${material.name}, ${material.kind}`);
  card.innerHTML = `
    <span class="product-photo"><img src="assets/${material.image}.webp" loading="lazy" alt=""></span>
    <span class="product-meta">

      <strong>${material.name}</strong>
      <span class="kind">${material.kind}</span>
    </span>`;
  card.addEventListener('click', () => {
    opener = card;
    details.innerHTML = `
      <article class="dialog-grid">
        <div class="product-photo"><img src="assets/${material.image}.webp" alt="Упаковка ${material.name}"></div>
        <div class="dialog-copy">
          <h2 id="product-name">${material.name}</h2>
          <p class="maker">${material.maker}</p>
          <p>${material.description}</p>
          <dl>${material.facts.map(([name, value]) => `<dt>${name}</dt><dd>${value}</dd>`).join('')}</dl>
          <a class="text-link" href="${material.link}" target="_blank" rel="noopener">Карточка производителя и техинформация</a>
        </div>
      </article>`;
    modal.showModal();
  });
  return card;
}
const makers = [...new Set(materials.map(material => material.maker))];
const groups = makers.map(maker => {
  const section = document.createElement('section');
  section.className = 'product-group';
  const heading = document.createElement('h4');
  heading.textContent = maker;
  const pair = document.createElement('div');
  pair.className = 'product-pair';
  pair.replaceChildren(...materials.filter(material => material.maker === maker).map(renderCard));
  section.append(heading, pair);
  return section;
});
grid.replaceChildren(...groups);
modal.addEventListener('close', () => opener?.focus({ preventScroll: true }));
modal.addEventListener('click', event => {
  if (event.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) modal.close();
});

const form = document.querySelector('#application-form');
const formMode = document.querySelector('#form-mode');
const error = document.querySelector('#form-error');
const success = document.querySelector('#form-success');
const consentInput = document.querySelector('#consent-input');
const nameInput = document.querySelector('#lead-name');
const phoneInput = document.querySelector('#lead-phone');

function subscriberDigits(value) {
  const text = value.trim();
  const digits = text.replace(/\D/g, '');
  const subscriber = text.startsWith('+7') ? digits.slice(1) : digits;
  return /^[78]\d{10}$/.test(subscriber) ? subscriber.slice(1) : subscriber;
}

function formatPhone(digits) {
  if (!digits) return '';
  const [area, first, second, last] = [
    digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10),
  ];
  return '+7 (' + area + (first ? ') ' + first : '')
    + (second ? '-' + second : '') + (last ? '-' + last : '');
}

phoneInput.addEventListener('beforeinput', event => {
  const { value, selectionStart: caret, selectionEnd } = phoneInput;
  if (caret !== selectionEnd || !value.startsWith('+7')) return;

  // Allow editing a digit adjacent to mask punctuation without getting stuck on it.
  if (event.inputType === 'deleteContentBackward' && caret > 2 && /\D/.test(value[caret - 1])) {
    let index = caret - 1;
    while (index > 1 && /\D/.test(value[index])) index--;
    if (index > 1) phoneInput.setSelectionRange(index, caret);
  }
  if (event.inputType === 'deleteContentForward' && caret < value.length && /\D/.test(value[caret])) {
    let index = Math.max(2, caret);
    while (index < value.length && /\D/.test(value[index])) index++;
    phoneInput.setSelectionRange(caret, Math.min(index + 1, value.length));
  }
});

phoneInput.addEventListener('input', () => {
  const { value, selectionStart } = phoneInput;
  if (value === '+' || value === '+7') return;
  const subscriber = subscriberDigits(value).slice(0, 10);
  const formatted = formatPhone(subscriber);
  if (value === formatted) return;

  const digitsAfterCaret = value.slice(selectionStart).replace(/\D/g, '').length;
  phoneInput.value = formatted;
  let caret = formatted.length;
  for (let remaining = digitsAfterCaret; caret > 4 && remaining > 0; caret--) {
    if (/\d/.test(formatted[caret - 1])) remaining--;
  }
  phoneInput.setSelectionRange(caret, caret);
});

const submit = form.querySelector('button[type=submit]');
const applicationTitle = document.querySelector('#application-title');
const applicationIntro = document.querySelector('#application-intro');
const application = document.querySelector('#application');
const bookingUnavailable = document.querySelector('#booking-unavailable');
let config = null;
let qualification = null;
let isSubmitting = false;

const practice = {
  basics: ['Сделайте первый выкрас с мастером', 'Декоратор покажет движение кельмы. На двух планшетах вы проверите, как меняется рисунок от угла и нажима.'],
  customer: ['Сделайте выкрасы для своего заказчика', 'На занятии сами нанесёте покрытие на планшеты. После высыхания заберёте свои выкрасы и сможете показать заказчику, как выглядит ваша работа.'],
  textures: ['Попробуйте две техники', 'Сделаете гладкий и рельефный образцы. Сравните их при боковом свете, чтобы выбрать технику для стены.'],
};

const qualificationForm = document.querySelector('#qualification-form');
const questionSteps = [...qualificationForm.querySelectorAll('fieldset')];
const questionCount = document.querySelector('#questionnaire-count');
const nextQuestion = document.querySelector('#questionnaire-next');
const previousQuestion = document.querySelector('#questionnaire-back');
const quizProgress = document.querySelector('.quiz-progress');
const bookingLinks = document.querySelectorAll('[data-booking-link]');
const compactBooking = window.matchMedia('(max-width: 900px), (max-height: 500px) and (orientation: landscape)');

function updateBookingLinks() {
  const section = compactBooking.matches ? '#registration' : '#questionnaire';
  for (const link of bookingLinks) link.setAttribute('href', section);
}
updateBookingLinks();
compactBooking.addEventListener('change', updateBookingLinks);
const qualificationResult = document.querySelector('#qualification-result');
const routeTitle = document.querySelector('#route-title');
const routeDescription = document.querySelector('#route-description');
const primaryRoute = document.querySelector('#route-primary');
let currentStep = 1;

function showQuestion(step) {
  currentStep = step;
  questionSteps.forEach((fieldset, index) => {
    fieldset.hidden = fieldset.disabled = index !== step - 1;
  });
  qualificationResult.hidden = true;
  qualificationForm.hidden = false;
  questionCount.textContent = `Вопрос ${step} из ${questionSteps.length}`;
  qualificationForm.style.setProperty('--quiz-progress', step / questionSteps.length);
  previousQuestion.hidden = step === 1;
  nextQuestion.textContent = step === questionSteps.length ? 'Посмотреть рекомендацию' : 'Дальше';
  questionSteps[step - 1].querySelector('legend').focus({ preventScroll: true });
  const progressTop = quizProgress.getBoundingClientRect().top;
  const actionBottom = nextQuestion.getBoundingClientRect().bottom;
  if (progressTop < 12 || actionBottom > window.innerHeight - 12) {
    quizProgress.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
}

function focusFor(goal) {
  if (goal === 'show') return 'customer';
  if (goal === 'practice') return 'basics';
  return 'textures';
}

qualificationForm.addEventListener('submit', event => {
  event.preventDefault();
  if (currentStep < questionSteps.length) {
    showQuestion(currentStep + 1);
    return;
  }
  const { experience, goal, topic, project } = qualificationForm.elements;
  const focus = focusFor(goal.value);
  qualification = {
    experience: experience.value,
    goal: goal.value,
    topic: topic.value,
    project: project.value,
    focus,
    recommended: 'workshop',
    requested: null,
  };
  const [title, description] = practice[focus];
  routeTitle.textContent = title;
  const experienceTip = {
    facade: 'Сначала сравним работу на фасаде и в комнате.',
    tried: 'Разберём, что было трудно при первой пробе.',
    interior: 'Обсудим, какие приёмы вы уже используете на объектах.',
  };
  const topics = {
    base: 'Разберём, как проверить основание и какие материалы понадобятся.',
    skills: 'Отдельно потренируемся соединять мазки без заметных полос и стыков.',
    clients: 'Обсудим, как показать выкрас и согласовать его до начала работ.',
    orders: 'Разберём, как посчитать объём материалов и заложить подготовку стены в смету.',
  };
  const projectTip = {
    active: 'Если удобно, принесите фото стены с вашего объекта.',
    upcoming: 'Расскажите, какую стену обсуждаете с заказчиком.',
  };
  routeDescription.textContent = [
    experienceTip[experience.value],
    description,
    topics[topic.value],
    projectTip[project.value],
  ].filter(Boolean).join(' ');
  qualificationForm.hidden = true;
  qualificationResult.hidden = false;
  routeTitle.focus();
});

previousQuestion.addEventListener('click', () => showQuestion(currentStep - 1));
for (const edit of document.querySelectorAll('#questionnaire-edit,#edit-contact')) edit.addEventListener('click', () => {
  if (isSubmitting) return;
  qualification = null;
  form.hidden = form.inert = true;
  application.hidden = true;
  showQuestion(1);
});

primaryRoute.addEventListener('click', async () => {
  if (!qualification || isSubmitting) {
    return;
  }
  const answers = qualification;
  primaryRoute.disabled = true;
  const ready = localDemo || await loadApplicationConfig();
  primaryRoute.disabled = false;
  if (qualification !== answers) return;

  answers.requested = 'workshop';
  applicationIntro.textContent = ready ? 'Позвоним, предложим даты и расскажем, как добраться до шоурума.' : '';
  bookingUnavailable.hidden = ready;
  error.hidden = success.hidden = true;
  qualificationResult.hidden = true;
  application.hidden = false;
  form.hidden = form.inert = !ready;
  applicationTitle.focus({ preventScroll: true });
  application.scrollIntoView({ block: compactBooking.matches ? 'start' : 'center', behavior: 'instant' });
});

function allowedUrl(value) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, location.href);
    if (url.username || url.password) return null;
    if (url.protocol === 'https:' || (url.protocol === 'http:' && url.origin === location.origin)) return url;
  } catch {}
  return null;
}

const localDemo = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  && new URLSearchParams(location.search).get('preview') === 'showroom';

async function loadApplicationConfig() {
  if (config) return true;
  if (location.protocol === 'file:') return false;
  try {
    const response = await fetch('application-config.json', {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return false;
    const settings = await response.json();
    const endpoint = allowedUrl(settings?.endpoint);
    if (!endpoint || endpoint.hash) return false;
    const policy = allowedUrl(settings.policyUrl);
    const consent = allowedUrl(settings.consentUrl);
    const consentVersion = String(settings.consentVersion ?? '').trim();
    if (!policy || !consent || policy.href === consent.href || !consentVersion) return false;

    config = { endpoint, consentVersion };
    document.querySelector('#policy-link').href = policy.href;
    document.querySelector('#consent-link').href = consent.href;
    document.querySelector('#consent-row').hidden = false;
    formMode.textContent = 'Свяжемся с вами, чтобы согласовать визит.';
    return true;
  } catch {
    return false;
  }
}

for (const field of [nameInput, phoneInput, consentInput]) {
  field.addEventListener('input', () => {
    field.removeAttribute('aria-invalid');
    error.hidden = true;
    success.hidden = true;
  });
}
function fail(text, field) {
  error.textContent = text;
  error.hidden = false;
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    field.focus();
  }
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!qualification?.requested || isSubmitting || (!config && !localDemo)) return;
  success.hidden = true;
  error.hidden = true;
  const name = nameInput.value.trim();
  const phoneDigits = subscriberDigits(phoneInput.value);
  if (name.length < 2 || name.length > 80) return fail('Укажите имя от 2 до 80 символов.', nameInput);
  if (phoneDigits.length !== 10) {
    return fail('Введите номер целиком. Например, +7 (999) 123-45-67.', phoneInput);
  }
  const phone = '+7' + phoneDigits;
  if (!config) {
    success.textContent = 'Поля заполнены верно. В предпросмотре заявка не отправляется.';
    success.hidden = false;
    return;
  }
  if (!consentInput.checked) return fail('Подтвердите согласие, чтобы мы могли ответить на заявку.', consentInput);
  isSubmitting = true;
  submit.disabled = true;
  const label = submit.textContent;
  submit.textContent = 'Отправляем…';
  const interest = qualification.topic === 'none' ? '' : qualification.topic;
  const objections = interest ? [interest] : [];
  try {
    const response = await fetch(config.endpoint, {
      method: 'POST', signal: AbortSignal.timeout(15000),
      redirect: 'error',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name, phone, team: form.elements.team.value.trim(), interest,
        objections, qualification, consent: true, consentVersion: config.consentVersion,
      }),
    });
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Application rejected');
    form.reset();
    success.textContent = 'Спасибо, заявка получена. Мы позвоним и предложим время занятия.';
    success.hidden = false;
  } catch {
    fail('Не удалось отправить заявку. Проверьте подключение и попробуйте ещё раз.');
  } finally {
    isSubmitting = false;
    submit.disabled = false;
    submit.textContent = label;
  }
});



const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', event => {
  const opening = !nav.classList.contains('open');
  toggleMenu(opening);
  if (opening && event.detail === 0) nav.querySelector('a').focus();
});
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('header')) toggleMenu(false);
});
const tone = document.querySelector('#tone');
const comparison = tone.closest('.comparison');
const handle = comparison.querySelector('.comparison-handle');
const swatches = document.querySelectorAll('[data-tone]');
let drag = null;

function compare(animate = false) {
  const value = tone.valueAsNumber;
  comparison.classList.toggle('changing-tone', animate);
  comparison.classList.toggle('edge', value === 0 || value === 100);
  comparison.style.setProperty('--pos', value + '%');
  tone.setAttribute('aria-valuetext', value + '% серого, ' + (100 - value) + '% бежевого');
  for (const swatch of swatches) {
    swatch.setAttribute('aria-pressed', String(Number(swatch.dataset.tone) === value));
  }
}

tone.addEventListener('input', () => compare());
for (const swatch of swatches) {
  swatch.addEventListener('click', () => {
    tone.value = swatch.dataset.tone;
    compare(true);
  });
}

handle.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  drag = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    value: tone.valueAsNumber,
    width: comparison.getBoundingClientRect().width,
    horizontal: false,
  };
  handle.setPointerCapture(event.pointerId);
  comparison.classList.remove('changing-tone');
});

handle.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x;
  const dy = event.clientY - drag.y;
  if (!drag.horizontal) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
    if (Math.abs(dy) >= Math.abs(dx)) {
      drag = null;
      return;
    }
    drag.horizontal = true;
  }
  tone.value = String(Math.round(Math.min(100, Math.max(0, drag.value + dx / drag.width * 100))));
  compare();
});

for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  handle.addEventListener(event, () => { drag = null; });
}
compare();
;
(() => {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 1024px), (min-width: 768px) and (hover: hover), (min-width: 768px) and (min-height: 544px)');
  const parallaxLayout = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)');
  const hero = document.querySelector('.hero');
  const heroVisual = hero.querySelector('.hero-visual');
  const heroMark = hero.querySelector('h1 svg');
  const revealed = new WeakSet();
  const easing = 'cubic-bezier(.25,.46,.3,1)';
  const plasterCurve = front => `shape(from -3% -4%, line to ${front + 2}% -4%,
    curve to ${front - 1}% 34% with ${front - 4}% 10% / ${front + 3}% 22%,
    curve to ${front - 3}% 71% with ${front - 3}% 46% / ${front + 1}% 57%,
    curve to ${front - 6}% 104% with ${front - 7}% 85% / ${front - 8}% 95%,
    line to -3% 104%, close)`;
  // Browsers without shape() get a low-amplitude approximation of the same sweep.
  const plasterEdge = CSS.supports('clip-path', plasterCurve(25)) ? plasterCurve : front =>
    `polygon(-3% -4%, ${front + 2}% -4%, ${front}% 12%, ${front}% 23%, ${front - 1}% 34%,
      ${front - 1.5}% 53%, ${front - 3}% 71%, ${front - 5}% 84%, ${front - 6}% 96%, ${front - 6}% 104%, -3% 104%)`;
  const plasterEnd = plasterEdge(111);
  let controller;

  const entrances = [
    ['.benefits > article', 'sequence'],
    ['.price-section > h2, .workshop-heading > h2, .textures-intro > h2, .section-intro > h2, .pitch > h2', 'text'],
    ['.price-section .rate, .workshop-heading > p, .textures-intro > p, .section-intro > p, .pitch > p', 'description'],
    ['.workshop-scenes img', 'small-stroke'],
    ['.workshop-scenes .scene-copy', 'description'],
    ['.workshop-end, .swatches, .textures-tip, .material-notes, .signup-terms', 'text'],
    ['.questions > details', 'sequence'],
    ['.takeaways', 'stroke']
  ];

  function setUpMotion() {
    controller?.abort();
    if (reducedMotion.matches) return;
    controller = new AbortController();
    const { signal } = controller;
    const pending = new Map();
    const playing = new Map();

    function animate(element, frames, options, name) {
      const animation = element.animate(frames, { easing, fill: 'backwards', ...options });
      animation.id = name;
      playing.set(element, animation);
      const clear = () => {
        if (playing.get(element) === animation) playing.delete(element);
      };
      animation.finished.then(clear, clear);
    }

    function reveal(element) {
      const { kind, index } = pending.get(element);
      pending.delete(element);
      element.classList.remove('motion-pending');
      revealed.add(element);
      const desktop = wide.matches;

      // The material frames use one mask for the full edge. Text follows Produckta's rise and easing.
      if (kind.includes('stroke')) {
        const start = plasterEdge(Number(getComputedStyle(element).getPropertyValue('--plaster-front')));
        const delay = kind === 'small-stroke' && desktop ? index * 75 : 0;
        animate(element, [{ clipPath: start, opacity: .63 }, { clipPath: plasterEnd, opacity: 1 }],
          { duration: kind === 'small-stroke' ? 780 : desktop ? 1120 : 870, delay }, 'plaster-stroke');
        return;
      }

      const shift = desktop ? 52 : 20;
      const stagger = desktop ? 170 : 60;
      const delay = kind === 'description' ? stagger : kind === 'sequence' && desktop ? (index % 3) * 55 : 0;
      animate(element, [{ opacity: 0, transform: 'translateY(' + shift + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: desktop ? 1050 : 650, delay }, 'content-rise');
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !pending.has(target)) continue;
        observer.unobserve(target);
        reveal(target);
      }
    }, { threshold: .12 });

    for (const [selector, kind] of entrances) {
      const candidates = [...document.querySelectorAll(selector)];
      candidates.forEach((element, index) => {
        if (revealed.has(element)) return;
        pending.set(element, { kind, index });
        if (element.getBoundingClientRect().top >= innerHeight) element.classList.add('motion-pending');
        observer.observe(element);
      });
    }

    if (!revealed.has(heroVisual) && hero.getBoundingClientRect().bottom > 0 && scrollY < 100) {
      pending.set(heroVisual, { kind: 'stroke', index: 0 });
      reveal(heroVisual);
      animate(heroMark, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }],
        { duration: 720, delay: 150 }, 'plaster-mark');
    }

    function settle(event) {
      if (!(event.target instanceof Element)) return;
      if (event.pointerType === 'touch' && !event.target.closest('a, button, input, select, textarea, label, summary')) return;
      for (let element = event.target; element; element = element.parentElement) {
        if (pending.delete(element)) {
          observer.unobserve(element);
          revealed.add(element);
          element.classList.remove('motion-pending');
        }
        playing.get(element)?.cancel();
      }
    }

    document.addEventListener('focusin', settle, { signal });
    document.addEventListener('pointerdown', settle, { signal });
    document.querySelector('.questions').addEventListener('click', event => {
      if (!(event.target instanceof Element) || event.defaultPrevented) return;
      const summary = event.target.closest('summary');
      if (!summary) return;
      const question = summary.parentElement;
      const answer = summary.nextElementSibling;
      playing.get(answer)?.cancel();
      if (question.open) return;

      event.preventDefault();
      question.open = true;
      animate(answer, [
        { height: '0px', opacity: .35 },
        { height: answer.getBoundingClientRect().height + 'px', opacity: 1 }
      ], { duration: 300 }, 'question-open');
    }, { signal });
    startParallax(signal);
    signal.addEventListener('abort', () => {
      observer.disconnect();
      for (const element of pending.keys()) element.classList.remove('motion-pending');
      for (const animation of playing.values()) animation.cancel();
    }, { once: true });
  }

  function startParallax(signal) {
    const photo = heroVisual.querySelector('.still');
    let active = false;
    let frame = 0;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      photo.style.removeProperty('--hero-motion-y');
      photo.style.removeProperty('--hero-motion-scale');
    }

    function movePhoto() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -box.top / box.height));
        photo.style.setProperty('--hero-motion-y', Math.round(41 * progress) + 'px');
        photo.style.setProperty('--hero-motion-scale', '1.085');
      });
    }

    function sync() {
      if (active && parallaxLayout.matches) {
        window.addEventListener('scroll', movePhoto, { passive: true, signal });
        movePhoto();
      } else {
        window.removeEventListener('scroll', movePhoto);
        clear();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    parallaxLayout.addEventListener('change', sync, { signal });
    signal.addEventListener('abort', () => {
      observer.disconnect();
      clear();
    }, { once: true });
  }

  reducedMotion.addEventListener('change', setUpMotion);
  setUpMotion();
})();
