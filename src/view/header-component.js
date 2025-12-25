import { createElement } from '../framework/render.js';

export default class HeaderComponent {
  getTemplate() {
    return `
      <header>
        <div class="menu">
          <a href="#">absolute cinema</a>
        </div>
      </header>
    `;
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }
}
