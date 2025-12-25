import MoviesBoardComponent from '../view/movies-board-component.js';
import MoviesListComponent from '../view/movies-list-component.js';
import MovieCardComponent from '../view/movie-card-component.js';
import FiltersComponent from '../view/filters-component.js';
import AddMovieFormComponent from '../view/add-movie-form-component.js';
import { render } from '../framework/render.js';

export default class MoviesBoardPresenter {
  constructor({ boardContainer, moviesModel }) {
    this.boardContainer = boardContainer;
    this.moviesModel = moviesModel;

    this.filters = {
      genre: '',
      year: '',
      favorite: false,
      watched: false,
      toWatch: false,
    };
  }

  init() {
    this.boardComponent = new MoviesBoardComponent();
    render(this.boardComponent, this.boardContainer);

    this.addMovieForm = new AddMovieFormComponent(this.handleAddMovie);
    render(this.addMovieForm, this.boardComponent.getElement());

    this.filtersComponent = new FiltersComponent(
      this.filters,
      this.handleFilterChange
    );
    render(this.filtersComponent, this.boardComponent.getElement());

    this.listComponent = new MoviesListComponent();
    render(this.listComponent, this.boardComponent.getElement());

    this.renderMovies();
  }

  handleAddMovie = async (movie) => {
    await this.moviesModel.addMovie(movie);
    this.updateMovies();
  };


  handleFilterChange = (change) => {
    if (change.type === 'flag') {
      this.filters[change.value] = !this.filters[change.value];
    } else {
      this.filters[change.type] = change.value;
    }

    this.updateMovies();
  };

  handleMovieFlagToggle = async (id, flag) => {
    await this.moviesModel.toggleFlag(id, flag);
    this.updateMovies();
  };

  handleDeleteMovie = (id) => {
    this.moviesModel.deleteMovie(id);
    this.updateMovies();
  };

  updateMovies() {
    this.listComponent.getElement().innerHTML = '';
    this.renderMovies();
  }

  renderMovies() {
    const movies = this.moviesModel
      .getMovies()
      .filter(this.applyFilters);

    movies.forEach((movie) => {
      render(
        new MovieCardComponent(movie, this.handleMovieFlagToggle, this.handleDeleteMovie),
        this.listComponent.getElement()
      );
    });
  }

  applyFilters = (movie) => {
    const { genre, year, favorite, watched, toWatch } = this.filters;

    if (genre && movie.genre !== genre) return false;
    if (year && movie.year !== Number(year)) return false;

    if (favorite && !movie.favorite) return false;
    if (watched && !movie.watched) return false;
    if (toWatch && !movie.toWatch) return false;

    return true;
  };
}
