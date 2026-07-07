import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class MovieService {
    private readonly API_BASE_URL = "http://www.omdbapi.com/?apikey=9a010c5"
    private httpClient = inject(HttpClient);

    public getMovies(title: string): Observable<any> {
        return this.httpClient.get<any>(`${this.API_BASE_URL}&s=${title}`);
    }
}
