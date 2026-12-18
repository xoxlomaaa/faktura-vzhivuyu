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
const error = document.querySelector('#form-error');
const success = document.querySelector('#form-success');
const consentInput = document.querySelector('#consent-input');
const nameInput = document.querySelector('#lead-name');
const phoneInput = document.querySelector('#lead-phone');
const fieldMessages = new Map([nameInput, phoneInput, consentInput].map(field =>
  [field, document.getElementById(field.id + '-error')]));

function subscriberDigits(value) {
  const text = value.trim();
  if (!/^\+?[\d\s().-]*$/.test(text)) return null;
  const digits = text.replace(/\D/g, '');
  if (text.startsWith('+')) return text.startsWith('+7') ? digits.slice(1) : null;
  return /^[78]\d{10}$/.test(digits) ? digits.slice(1) : digits;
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
  const subscriber = subscriberDigits(value);
  if (subscriber === null || subscriber.length > 10) return;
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
const application = document.querySelector('#application');
const registration = document.querySelector('#registration');
let settingsRequest;
let qualification = null;
let isSubmitting = false;

const qualificationForm = document.querySelector('#qualification-form');
const questionSteps = [...qualificationForm.querySelectorAll('fieldset')];
const questionCount = document.querySelector('#questionnaire-count');
const nextQuestion = document.querySelector('#questionnaire-next');
const previousQuestion = document.querySelector('#questionnaire-back');
const quizProgress = document.querySelector('.quiz-progress');
const quizError = document.querySelector('#quiz-error');
const bookingLinks = document.querySelectorAll('[data-booking-link]');
const compactBooking = window.matchMedia('(max-width: 900px), (max-height: 500px) and (orientation: landscape)');
const reduceFormMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let bookingHeightTimer;

function scrollToBooking(element, block = 'nearest') {
  element.scrollIntoView({ block, behavior: reduceFormMotion.matches ? 'instant' : 'smooth' });
}

function setUpPhoneViewport() {
  const viewport = window.visualViewport;
  if (!viewport) return () => false;

  const touch = matchMedia('(any-pointer: coarse)');
  const phoneField = phoneInput.closest('.form-field');
  let lastHeight = viewport.height;
  let lastWidth = viewport.width;
  let settleTimer;
  let assistUntil = 0;

  function stopAssist() {
    clearTimeout(settleTimer);
    if (performance.now() < assistUntil) window.scrollTo({ top: window.scrollY, behavior: 'instant' });
    assistUntil = 0;
  }

  function keepVisible() {
    if (!touch.matches || Math.abs(viewport.scale - 1) > .03 || document.activeElement !== phoneInput) return false;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      const top = viewport.offsetTop + 12;
      const bottom = viewport.offsetTop + viewport.height - 12;
      const field = phoneField.getBoundingClientRect();
      const input = phoneInput.getBoundingClientRect();
      const start = field.height <= bottom - top ? field.top : input.top;
      const end = field.bottom - start <= bottom - top ? field.bottom : input.bottom;
      const delta = start < top ? start - top : Math.max(0, end - bottom);
      if (Math.abs(delta) <= 1) return;

      const smooth = !reduceFormMotion.matches;
      if (smooth) assistUntil = performance.now() + 400;
      window.scrollBy({ top: delta, behavior: smooth ? 'smooth' : 'instant' });
    }, 120);
    return true;
  }

  viewport.addEventListener('resize', () => {
    const shrank = viewport.height < lastHeight && Math.abs(viewport.width - lastWidth) < 2;
    lastHeight = viewport.height;
    lastWidth = viewport.width;
    if (shrank) keepVisible();
    else stopAssist();
  });
  document.addEventListener('scrollend', () => { assistUntil = 0; });
  phoneInput.addEventListener('focus', keepVisible);
  phoneInput.addEventListener('blur', stopAssist);
  return keepVisible;
}

const keepPhoneVisible = setUpPhoneViewport();

function holdBookingHeight() {
  if (!compactBooking.matches || reduceFormMotion.matches) return;
  // A shorter step near the bottom would otherwise clamp the current scroll position.
  registration.style.minHeight = registration.offsetHeight + 'px';
  clearTimeout(bookingHeightTimer);
  bookingHeightTimer = setTimeout(() => registration.style.removeProperty('min-height'), 650);
}

function updateBookingLinks() {
  const section = compactBooking.matches ? '#registration' : '#questionnaire';
  for (const link of bookingLinks) link.setAttribute('href', section);
}
updateBookingLinks();
compactBooking.addEventListener('change', updateBookingLinks);
let currentStep = 1;

function clearQuizError() {
  const invalid = qualificationForm.querySelector('[aria-invalid]');
  invalid?.removeAttribute('aria-invalid');
  invalid?.removeAttribute('aria-describedby');
  quizError.hidden = true;
}

function showQuestion(step) {
  holdBookingHeight();
  clearQuizError();
  application.hidden = true;
  currentStep = step;
  questionSteps.forEach((fieldset, index) => {
    fieldset.hidden = fieldset.disabled = index !== step - 1;
  });
  qualificationForm.hidden = false;
  questionCount.textContent = `Вопрос ${step} из ${questionSteps.length}`;
  qualificationForm.style.setProperty('--quiz-progress', step / questionSteps.length);
  previousQuestion.hidden = step === 1;
  questionSteps[step - 1].querySelector('legend').focus({ preventScroll: true });
  const progressTop = quizProgress.getBoundingClientRect().top;
  const actionBottom = nextQuestion.getBoundingClientRect().bottom;
  if (progressTop < 12 || actionBottom > window.innerHeight - 12) {
    scrollToBooking(quizProgress, 'start');
  }
}

function focusFor(goal) {
  if (goal === 'show') return 'customer';
  if (goal === 'practice') return 'basics';
  return 'textures';
}

qualificationForm.addEventListener('submit', event => {
  event.preventDefault();
  const step = questionSteps[currentStep - 1];
  if (!step.querySelector('input:checked')) {
    const firstOption = step.querySelector('input');
    firstOption.setAttribute('aria-describedby', quizError.id);
    fail('Выберите ответ, чтобы продолжить.', firstOption, quizError);
    return;
  }
  if (currentStep < questionSteps.length) {
    showQuestion(currentStep + 1);
    return;
  }
  const { experience, goal, topic, project } = qualificationForm.elements;
  qualification = {
    experience: experience.value,
    goal: goal.value,
    topic: topic.value,
    project: project.value,
    focus: focusFor(goal.value),
    recommended: 'workshop',
    requested: 'workshop',
  };
  error.hidden = success.hidden = true;
  consentInput.checked = false;
  for (const field of fieldMessages.keys()) clearFieldError(field);
  holdBookingHeight();
  qualificationForm.hidden = true;
  application.hidden = false;
  applicationTitle.focus({ preventScroll: true });
  if (compactBooking.matches) scrollToBooking(registration, 'start');
  else scrollToBooking(application, 'center');
  applicationSettings();
});

qualificationForm.addEventListener('change', clearQuizError);
previousQuestion.addEventListener('click', () => showQuestion(currentStep - 1));
document.querySelector('#edit-contact').addEventListener('click', () => {
  if (isSubmitting) return;
  qualification = null;
  showQuestion(currentStep);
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
  if (localDemo || location.protocol === 'file:') return null;
  const response = await fetch('application-config.json', {
    cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error('Application settings unavailable');

  const settings = await response.json();
  if (!settings || typeof settings !== 'object' || Array.isArray(settings)) throw new Error('Invalid application settings');
  if (!Object.keys(settings).length) return null;
  const endpoint = allowedUrl(settings.endpoint);
  const policy = allowedUrl(settings.policyUrl);
  const consent = allowedUrl(settings.consentUrl);
  const consentVersion = String(settings.consentVersion ?? '').trim();
  if (!endpoint || endpoint.search || endpoint.hash || !policy || !consent
      || policy.origin !== location.origin || consent.origin !== location.origin
      || policy.href === consent.href || !consentVersion) throw new Error('Invalid application settings');

  const [policyText, consentText] = await Promise.all([documentText(policy), documentText(consent)]);
  for (const [id, text] of [['policy-body', policyText], ['consent-body', consentText]]) {
    const paragraph = document.createElement('p');
    paragraph.className = 'document-plain';
    paragraph.textContent = text;
    document.getElementById(id).replaceChildren(paragraph);
  }
  consentInput.checked = false;
  return { endpoint, consentVersion };
}

async function documentText(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(6000) });
  if (!response.ok || !/^text\/plain(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
    throw new Error('Application document unavailable');
  }
  const text = (await response.text()).trim();
  if (!text) throw new Error('Empty application document');
  return text;
}

function applicationSettings() {
  settingsRequest ??= loadApplicationConfig().catch(() => {
    settingsRequest = undefined;
    return { unavailable: true };
  });
  return settingsRequest;
}

for (const trigger of document.querySelectorAll('[data-document]')) {
  trigger.addEventListener('click', () => {
    document.getElementById(trigger.dataset.document).showModal();
    applicationSettings();
  });
}

function clearFieldError(field) {
  const message = fieldMessages.get(field);
  field.removeAttribute('aria-invalid');
  message.hidden = true;
  message.textContent = '';
}

for (const field of fieldMessages.keys()) {
  field.addEventListener('input', () => {
    clearFieldError(field);
    error.hidden = true;
    success.hidden = true;
  });
}
function fail(text, field, message = fieldMessages.get(field) ?? error) {
  message.textContent = text;
  message.hidden = false;
  if (field) {
    field.setAttribute('aria-invalid', 'true');
    field.focus({ preventScroll: true });
  }
  if (field === phoneInput && keepPhoneVisible()) return;
  const target = message === quizError ? message : field?.closest('.form-field, .booking-consent') ?? message;
  scrollToBooking(target);
}
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!qualification?.requested || isSubmitting) return;
  success.hidden = true;
  error.hidden = true;
  for (const field of fieldMessages.keys()) clearFieldError(field);
  const name = nameInput.value.trim();
  const phoneDigits = subscriberDigits(phoneInput.value);
  const team = form.elements.team.value.trim();
  if (name.length < 2 || name.length > 80 || !/\p{L}/u.test(name)) return fail('Укажите имя, чтобы мы знали, как к вам обращаться.', nameInput);
  if (phoneDigits?.length !== 10) {
    return fail('Проверьте номер. Нужны 10 цифр после +7.', phoneInput);
  }
  if (!consentInput.checked) return fail('Подтвердите согласие, чтобы мы могли ответить на заявку.', consentInput);
  isSubmitting = true;
  submit.disabled = true;
  const label = submit.textContent;
  submit.textContent = 'Отправляем…';
  const interest = qualification.topic === 'none' ? '' : qualification.topic;
  const objections = interest ? [interest] : [];
  try {
    const config = await applicationSettings();
    if (config?.unavailable) throw new Error('Application settings unavailable');
    if (!consentInput.checked) return fail('Ознакомьтесь с текстом согласия и поставьте галочку ещё раз.', consentInput);

    if (config) {
      const response = await fetch(config.endpoint, {
        method: 'POST', signal: AbortSignal.timeout(15000),
        redirect: 'error',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, phone: '+7' + phoneDigits, team, interest,
          objections, qualification, consent: true, consentVersion: config.consentVersion,
        }),
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error('Application rejected');
    }
    form.reset();
    success.textContent = config ? 'Заявка принята. Позвоним, чтобы согласовать дату.' : 'Пробная отправка прошла. Контакты не переданы.';
    success.hidden = false;
    scrollToBooking(success);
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
const compactNavigation = matchMedia('(max-width: 1080px)');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  nav.inert = compactNavigation.matches && !open;
}
compactNavigation.addEventListener('change', () => toggleMenu(false));
toggleMenu(false);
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
    ['.price-section, .workshop-heading > h2, .textures-intro > h2, .section-intro > h2, .pitch > h2', 'text'],
    ['.workshop-heading > p, .textures-intro > p, .section-intro > p, .pitch > p:not(.signup-discount)', 'description'],
    ['.workshop-scenes img', 'small-stroke'],
    ['.workshop-scenes .scene-copy', 'description'],
    ['.workshop-end, .textures-tip, .material-notes, .signup-discount', 'text'],
    ['.textures-room, .questionnaire-panel, footer', 'surface'],
    ['.swatches > button, .questions > details, .signup-terms > div', 'sequence'],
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

      if (kind === 'surface') {
        animate(element, [{ opacity: 0 }, { opacity: 1 }],
          { duration: desktop ? 680 : 480 }, 'surface-appear');
        return;
      }

      // The material frames use one mask for the full edge. Text follows Produckta's rise and easing.
      if (kind.includes('stroke')) {
        const start = plasterEdge(Number(getComputedStyle(element).getPropertyValue('--plaster-front')));
        const delay = kind === 'small-stroke' && desktop ? index * 75 : 0;
        animate(element, [{ clipPath: start, opacity: .63 }, { clipPath: plasterEnd, opacity: 1 }],
          { duration: kind === 'small-stroke' ? 780 : desktop ? 1120 : 870, delay }, 'plaster-stroke');
        return;
      }

      const shift = desktop ? 34 : 18;
      const stagger = desktop ? 110 : 45;
      const delay = kind === 'description' ? stagger : kind === 'sequence' && desktop ? (index % 3) * 55 : 0;
      animate(element, [{ opacity: 0, transform: 'translateY(' + shift + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: desktop ? 850 : 620, delay }, 'content-rise');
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
      animate(hero.querySelector('.hero-copy'), [{ transform: 'translateY(12px)' }, { transform: 'none' }],
        { duration: 540 }, 'hero-copy-enter');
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
    for (const summary of document.querySelectorAll('.questions > details > summary, .material-notes > details > summary')) {
      animateDisclosure(summary, signal);
    }
    startParallax(signal);
    signal.addEventListener('abort', () => {
      observer.disconnect();
      for (const element of pending.keys()) element.classList.remove('motion-pending');
      for (const animation of playing.values()) animation.cancel();
    }, { once: true });
  }

  function animateDisclosure(summary, signal) {
    const details = summary.parentElement;
    const panel = summary.nextElementSibling;
    const material = panel.classList.contains('coating-panel');
    let animation;
    let expanded = details.open;

    function finish() {
      details.open = expanded;
      panel.inert = false;
      details.removeAttribute('data-disclosure-motion');
      animation?.cancel();
      animation = undefined;
    }

    summary.addEventListener('click', event => {
      if (event.defaultPrevented) return;
      event.preventDefault();
      expanded = !(animation ? expanded : details.open);
      const height = details.open ? panel.getBoundingClientRect().height : 0;
      const opacity = details.open ? getComputedStyle(panel).opacity : .55;

      animation?.cancel();
      details.open = true;
      if (!expanded && panel.contains(document.activeElement)) summary.focus({ preventScroll: true });
      panel.inert = !expanded;
      details.dataset.disclosureMotion = expanded ? 'opening' : 'closing';

      const frames = [
        { height: height + 'px', opacity },
        { height: (expanded ? panel.getBoundingClientRect().height : 0) + 'px', opacity: expanded ? 1 : .45 }
      ];
      const duration = material ? (expanded ? 440 : 340) : (expanded ? 310 : 250);
      const current = panel.animate(frames, { duration, easing, fill: 'both' });
      current.id = expanded ? 'disclosure-open' : 'disclosure-close';
      animation = current;
      current.finished.then(() => {
        if (animation === current) finish();
      }, () => {});
    }, { signal });

    // A keyboard user can reach the next control before the panel is fully visible.
    panel.addEventListener('focusin', () => {
      if (animation && expanded) finish();
    }, { signal });
    signal.addEventListener('abort', () => {
      if (animation) finish();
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
