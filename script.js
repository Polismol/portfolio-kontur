const heroTexts = {
  role: {
    label: 'кому',
    title: 'Не всем одно и то же.',
    text: 'Бухгалтеру, логисту и руководителю нужны разные причины включиться.'
  },
  value: {
    label: 'смысл',
    title: 'Не список функций.',
    text: 'Показываем, какую работу станет проще сделать.'
  },
  format: {
    label: 'формат',
    title: 'Не активность ради активности.',
    text: 'Вебинар, статья или акция должны вести к понятному следующему шагу.'
  },
  metric: {
    label: 'цифра',
    title: 'Не отчёт после запуска.',
    text: 'До старта понятно, что считаем: регистрацию, заявку, стоимость клиента или выручку.'
  }
};

const heroResult = document.querySelector('#hero-result');
document.querySelectorAll('.chain-step').forEach((button) => {
  button.addEventListener('click', () => {
    const data = heroTexts[button.dataset.builder];
    if (!data) return;
    document.querySelectorAll('.chain-step').forEach((item) => {
      item.classList.toggle('is-active', item === button);
    });
    heroResult.innerHTML = `<span>${data.label}</span><strong>${data.title}</strong><p>${data.text}</p>`;
  });
});

const state = {
  role: 'accountant',
  format: 'webinar',
  metric: 'registration'
};

const roles = {
  accountant: 'бухгалтер',
  logist: 'логист',
  director: 'руководитель'
};
const formats = {
  webinar: 'вебинар',
  article: 'статья',
  offer: 'акция'
};
const metrics = {
  registration: 'регистрация',
  lead: 'заявка',
  cost: 'стоимость клиента'
};

const texts = {
  accountant: {
    title: 'Бухгалтеру важно закрыть документы быстрее.',
    text: 'Показываем путь без бумаги, лишних уточнений и ручного контроля.'
  },
  logist: {
    title: 'Логисту важно видеть статусы.',
    text: 'Показываем, где меньше ручной сверки, ожидания и вопросов между участниками перевозки.'
  },
  director: {
    title: 'Руководителю важен процесс.',
    text: 'Показываем, что меняется в сроках, контроле, стоимости и прозрачности.'
  }
};

const activityLabel = document.querySelector('#activity-label');
const activityTitle = document.querySelector('#activity-title');
const activityText = document.querySelector('#activity-text');

function renderActivity() {
  activityLabel.textContent = `${roles[state.role]} · ${formats[state.format]} · ${metrics[state.metric]}`;
  activityTitle.textContent = texts[state.role].title;
  activityText.textContent = texts[state.role].text;
}

document.querySelectorAll('.choice').forEach((button) => {
  button.addEventListener('click', () => {
    const type = button.dataset.type;
    const value = button.dataset.value;
    state[type] = value;

    document.querySelectorAll(`.choice[data-type="${type}"]`).forEach((item) => {
      item.classList.toggle('is-selected', item === button);
    });

    renderActivity();
  });
});

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const reply = String(formData.get('reply') || '').trim();

    if (!name || !message || !reply) {
      form.reportValidity();
      return;
    }

    const subject = 'Контур / отклик Полины';
    const body = [
      `Имя / компания: ${name}`,
      '',
      `Сообщение: ${message}`,
      '',
      `Контакт для ответа: ${reply}`
    ].join('\n');

    window.location.href = `mailto:i@polismol.ru?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
