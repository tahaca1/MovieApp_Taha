import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';
import { HeadBarComponent } from '../head-bar/head-bar.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterLink, HeadBarComponent, SearchBarComponent],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css']
})
export class MovieListComponent implements OnInit {
  private movieService = inject(MovieService);
  movies: Movie[] = [];

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movieService.getMovieList().subscribe(data => {
      this.movies = data;
    });
  }

  handleSearch(title: string) {
    if (title.trim()) {
      this.movieService.getMovieByTitle(title).subscribe(data => {
        this.movies = data;
      });
    } else {
      this.loadMovies();
    }
  }
}
