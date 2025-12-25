const END_POINT = 'https://69485a011ee66d04a44f4e2d.mockapi.io';

export default class MoviesApi {
  getMovies() {
    return fetch(`${END_POINT}/movies`)
      .then((response) => response.json());
  }

  addMovie(movie) {
    return fetch(`${END_POINT}/movies`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(movie)
    }).then((response) => response.json());
  }

  updateMovie(id, movie) {
    return fetch(`${END_POINT}/movies/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(movie)
    }).then((response) => response.json());
  }
}
