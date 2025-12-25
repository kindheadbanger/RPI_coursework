import { createElement } from '../framework/render.js';

export default class MoviesListComponent {
  getTemplate() {
    return `<div class="movies-list"></div>`;
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }
}
