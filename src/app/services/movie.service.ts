import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Movie, MovieResponse } from '../models/movie';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private apiKey = environment.apiKey;
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getMovieList(): Observable<Movie[]> {
    const url = `${this.baseUrl}/movie/popular?api_key=${this.apiKey}`;
    return this.http.get<MovieResponse>(url).pipe(
      map(res => res.results || []),
      catchError(() => of([]))
    );
  }

  getMovieById(id: number): Observable<Movie | undefined> {
    const url = `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}`;
    return this.http.get<Movie>(url).pipe(
      catchError(() => of(undefined))
    );
  }

  getMovieByTitle(title: string): Observable<Movie[]> {
    if (!title.trim()) return of([]);
    const url = `${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${encodeURIComponent(title)}`;
    return this.http.get<MovieResponse>(url).pipe(
      map(res => res.results || []),
      catchError(() => of([]))
    );
  }
}