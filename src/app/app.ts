import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MovieService } from './services/movie';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  title = 'Movie Search';
  query = '';
  loading = false;
  movie: any = null;
  error: string | null = null;

  moviePosters = [
    'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
    'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
    'https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg',
    'https://m.media-amazon.com/images/M/MV5BMTU4NjczODkwM15BMl5BanBnXkFtZTcwMzEyMTIyMw@@._V1_SX300.jpg',
    'https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg'
  ];

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    setTimeout(() => this.createFallingPosters(), 100);
  }

  createFallingPosters() {
    const container = document.querySelector('.falling-posters');
    if (!container) return;

    for (let i = 0; i < 15; i++) {
      const poster = document.createElement('img');
      poster.src = this.moviePosters[Math.floor(Math.random() * this.moviePosters.length)];
      poster.className = 'falling-poster';
      poster.style.left = Math.random() * 100 + '%';
      poster.style.animationDelay = Math.random() * 3 + 's';
      poster.style.animationDuration = (Math.random() * 3 + 2) + 's';
      container.appendChild(poster);
    }
  }

  search() {
    if (!this.query) return;
    this.loading = true;
    this.error = null;
    this.movie = null;

    this.movieService.getMovieByTitle(this.query).subscribe({
      next: (res) => {
        this.movie = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || err?.message || 'Error fetching movie';
        this.loading = false;
      }
    });
  }
}
