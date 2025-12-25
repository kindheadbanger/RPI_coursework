import { createElement } from '../framework/render.js';
import { GenreLabel } from '../const.js';

function createMovieCardTemplate({ title, year, genre, favorite, watched, toWatch }) {
  return `
    <article class="movie">
      <div class="movie-info">
        <h2>${title}</h2>
        <p>Год выхода: ${year}</p>
        <p>Жанр: ${GenreLabel[genre] ?? genre}</p>
      </div>

      <div class="actions">
        <button class="movie-flag ${favorite ? 'active' : ''}" data-flag="favorite">Избранное</button>
        <button class="movie-flag ${toWatch ? 'active' : ''}" data-flag="toWatch">Буду смотреть</button>
        <button class="movie-flag ${watched ? 'active' : ''}" data-flag="watched">Смотрел</button>

        <button class="movie-delete">Удалить</button>
      </div>
    </article>
  `;
}

export default class MovieCardComponent {
  constructor(movie, onToggle, onDelete) {
    this.movie = movie;
    this.onToggle = onToggle;
    this.onDelete = onDelete;
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(createMovieCardTemplate(this.movie));

      this.element.querySelectorAll('.movie-flag')
        .forEach((btn) => {
          btn.addEventListener('click', () => {
            this.onToggle(this.movie.id, btn.dataset.flag);
          });
        });

      this.element.querySelector('.movie-delete')
        .addEventListener('click', () => {
          this.onDelete(this.movie.id);
        });
    }

    return this.element;
  }
}
