import { createElement } from '../framework/render.js';

export default class MoviesBoardComponent {
  getTemplate() {
    return `<section class="movies-board"></section>`;
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }
}
