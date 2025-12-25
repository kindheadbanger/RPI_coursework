import { createElement } from '../framework/render.js';

function createAddMovieFormTemplate() {
  return `
    <section class="add-movie">
      <h2>Добавить фильм</h2>

      <form class="add-movie__form">
        <input type="text" name="title" placeholder="Название" required />
        <input type="number" name="year" placeholder="Год" required />

        <select name="genre" required>
          <option value="">Жанр</option>
          <option value="drama">Драма</option>
          <option value="comedy">Комедия</option>
          <option value="thriller">Триллер</option>
        </select>

        <button type="submit">Добавить</button>
      </form>
    </section>
  `;
}

export default class AddMovieFormComponent {
  constructor(onSubmit) {
    this.onSubmit = onSubmit;
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(createAddMovieFormTemplate());

      this.element.querySelector('form')
        .addEventListener('submit', (evt) => {
          evt.preventDefault();

          const formData = new FormData(evt.target);

          this.onSubmit({
            title: formData.get('title'),
            year: Number(formData.get('year')),
            genre: formData.get('genre'),
          });

          evt.target.reset();
        });
    }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
