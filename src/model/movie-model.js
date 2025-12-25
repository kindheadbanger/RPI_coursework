export default class MovieModel {
  constructor(api) {
    this.api = api;
    this.movies = [];
  }

  async init() {
    this.movies = await this.api.getMovies();
  }

  getMovies() {
    return this.movies;
  }

  async toggleFlag(id, flag) {
    const movie = this.movies.find((m) => m.id === id);

    const updatedMovie = {
      ...movie,
      [flag]: !movie[flag],
    };

    await this.api.updateMovie(id, updatedMovie);

    movie[flag] = !movie[flag];
  }

  async addMovie({ title, year, genre }) {
    const newMovie = await this.api.addMovie({
      title,
      year,
      genre,
      favorite: false,
      watched: false,
      toWatch: false,
    });

    this.movies.push(newMovie);
  }

  async deleteMovie(id) {
    this.movies = this.movies.filter((movie) => movie.id !== id);
  }
}
