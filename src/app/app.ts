import { Component } from '@angular/core';
import { SeeMovies } from './components/see-movies/see-movies';

@Component({
  selector: 'app-root',
  imports: [SeeMovies],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
