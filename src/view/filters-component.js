import { createElement } from '../framework/render.js';

function createFiltersComponentTemplate(filters) {
  return `
    <section class="filters-section">
      <div class="filters">
        <select data-filter="genre">
          <option value="">Все жанры</option>
          <option value="drama">Драма</option>
          <option value="comedy">Комедия</option>
          <option value="thriller">Триллер</option>
        </select>

        <input
          type="number"
          data-filter="year"
          placeholder="Год выхода"
          class="year-input"
        />

        <button
          class="filter-flag ${filters.favorite ? 'active' : ''}"
          data-flag="favorite"
        >
          Избранное
        </button>

        <button
          class="filter-flag ${filters.toWatch ? 'active' : ''}"
          data-flag="toWatch"
        >
          Буду смотреть
        </button>

        <button
          class="filter-flag ${filters.watched ? 'active' : ''}"
          data-flag="watched"
        >
          Смотрел
        </button>
      </div>
    </section>
  `;
}

export default class FiltersComponent {
  constructor(filters, onFilterChange) {
    this.filters = filters;
    this.onFilterChange = onFilterChange;
  }

  getTemplate() {
    return createFiltersComponentTemplate(this.filters);
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());

      this.element.querySelectorAll('select, input')
        .forEach((select) => {
          select.addEventListener('change', (evt) => {
            this.onFilterChange({
              type: evt.target.dataset.filter,
              value: evt.target.value
            });
          });
        });

      this.element.querySelectorAll('.filter-flag')
        .forEach((button) => {
          button.addEventListener('click', (evt) => {
            const flag = evt.target.dataset.flag;

            evt.target.classList.toggle('active');

            this.onFilterChange({
              type: 'flag',
              value: flag,
            });
          });
        });
      }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}
