import { Injectable, signal } from '@angular/core';

export interface Movie {
  title: string;
  director: string;
  year: number;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private _movies = signal<Movie[]>([
    { title: 'Inception', director: 'Christopher Nolan', year: 2010 },
    { title: 'Interstellar', director: 'Christopher Nolan', year: 2014 },
    { title: 'The Matrix', director: 'Wachowski Sisters', year: 1999 }
  ]);

  private _favourites = signal<Movie[]>([]);

  movies = this._movies.asReadonly();
  favourites = this._favourites.asReadonly();

  addFav(movie: Movie) {
    if (!this._favourites().some(m => m.title === movie.title)) {
      this._favourites.update(f => [...f, movie]);
    }
  }

  delFav(movie: Movie) {
    this._favourites.update(f => f.filter(m => m.title !== movie.title));
  }

  isFavourite(movie: Movie): boolean {
    return this._favourites().some(m => m.title === movie.title);
  }
}
