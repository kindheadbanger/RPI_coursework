import { createElement } from '../framework/render.js';

function createProfileComponentTemplate() {
  return `
    <aside class="profile">
      <img src="" alt="Аватар">
      <p>Никита Данилов</p>
      <button>Изменить</button>
      <button>Выйти</button>
    </aside>
  `;
}

export default class ProfileComponent {
  getTemplate() {
    return createProfileComponentTemplate();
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
