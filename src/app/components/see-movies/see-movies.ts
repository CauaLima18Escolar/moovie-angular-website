import { Component, inject, signal,  } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import Movie from '../../model/Movie';

@Component({
  selector: 'app-see-movies',
  imports: [],
  templateUrl: './see-movies.html',
  styleUrl: './see-movies.css',
})
export class SeeMovies {
  private movies = signal<Movie[]>([]);
  private service: MovieService = inject(MovieService);
  private hasErrors = false;
  
  constructor() {
    this.searchForMovies("Resident Evil");
  }

  public searchForMovies(title: string) {
    this.service.getMovies(title).subscribe({
      next: (res) => {
        if (res.Response === "True") {
          this.movies.set(res.Search)
          console.log(res.Search)
          this.setHasErrors(false)
        } else {
          this.setHasErrors(true)
        }
      },
      error: (err) => {
        this.setHasErrors(true)
        console.error("Erro ao buscar filmes: " + err);
      }
    })
  }

  private setHasErrors(bool: boolean) {
    this.hasErrors = bool
  }

  public getHasErrors(): boolean {
    return this.hasErrors;
  }

  public getMovies(): Movie[] {
    return this.movies()
  }
}
