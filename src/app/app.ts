import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from './movieservice';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [CommonModule]
})
export class App {
  movieService = inject(MovieService);

  addFavourite(movie: any) {
    this.movieService.addFav(movie);
  }

  removeFavourite(movie: any) {
    this.movieService.delFav(movie);
  }
}
