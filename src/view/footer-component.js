import { createElement } from '../framework/render.js';

function createFooterComponentTemplate() {
  return (
    `<footer>
        <div class="column">
            <b>Разделы</b>
            <span>Фильмы</span>
            <span>Сериалы</span>
        </div>
        <div class="column">
            <b>Помощь</b>
            <span>Справка</span>
            <span>Документация</span>
            <span>Пользователи ПО</span>
        </div>
        <div class="social">
            <b>Подписывайся&nbsp;</b>
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/VK.com-logo.svg">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg">
        </div>
    </footer>`
  );
}

export default class FooterComponent {
  getTemplate() {
    return createFooterComponentTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
