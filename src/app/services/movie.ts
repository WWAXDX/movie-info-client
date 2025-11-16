import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private baseUrl = 'https://localhost:7111/api/Movies';

  constructor(private http: HttpClient) {}

  getMovieByTitle(title: string): Observable<any> {
    return this.http.get(this.baseUrl, { params: { title: title } });
  }
}
