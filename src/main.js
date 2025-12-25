import HeaderComponent from './view/header-component.js';
import MoviesBoardPresenter from './presenter/movies-board-presenter.js';
import MovieModel from './model/movie-model.js';
import MoviesApi from './api/movies-api.js';
import { render, RenderPosition } from './framework/render.js';

const bodyContainer = document.querySelector('.board-app');
const mainContainer = document.querySelector('.main-section');

render(new HeaderComponent(), bodyContainer, RenderPosition.AFTERBEGIN);

const moviesApi = new MoviesApi();
const moviesModel = new MovieModel(moviesApi);

await moviesModel.init();

const presenter = new MoviesBoardPresenter({
  boardContainer: mainContainer,
  moviesModel,
});

presenter.init();
