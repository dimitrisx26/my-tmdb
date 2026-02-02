import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable, of, throwError } from 'rxjs';
import { map, tap, switchMap, catchError } from 'rxjs/operators';
import { Movie, MovieDetails, ApiResponse, GuestSessionResponse, RatingResponse } from '../models';
import { LocalStorageService } from './local-storage.service';

@Injectable({ providedIn: 'root' })
export class TmdbApiService {

  /**
   * Common HTTP parameters for all requests.
   */
  private readonly params: HttpParams = new HttpParams().set(
    'api_key',
    environment.tmdb.apiKey,
  );

  /**
   * Key for storing guest session expiration time in localStorage.
   */
  private readonly EXPIRES_KEY = 'tmdb_guest_session_expires_at';

  /**
   * Key for storing guest session ID in localStorage.
   */
  private readonly SESSION_KEY = 'tmdb_guest_session_id';

  /**
   * @param http The HttpClient used for making API requests.
   * @param storage The LocalStorageService for storing guest session data.
   */
  constructor(
    private http: HttpClient,
    private storage: LocalStorageService
  ) { }

  /**
   * Create a new TMDb guest session.
   * Returns the API response.
   */
  createGuestSession(): Observable<GuestSessionResponse> {
    return this.http
      .get<GuestSessionResponse>(`${environment.tmdb.baseUrl}/authentication/guest_session/new`, {
        params: this.params,
      })
      .pipe(
        tap((response) => {
          if (!response.success) {
            throw new Error(response.status_message || 'Failed to create guest session');
          }
        })
      );
  }

  /**
   * Ensure a guest session exists locally. Returns the `guest_session_id`.
   * Reuses valid stored session or creates a new one if expired/missing.
   */
  ensureGuestSession(): Observable<string> {
    const stored = this.storage.getItem(this.SESSION_KEY);

    if (stored && this.isSessionValid()) {
      return of(stored);
    }

    return this.createGuestSession().pipe(
      tap((response) => {
        this.storage.setItem(this.SESSION_KEY, response.guest_session_id);
        this.storage.setItem(this.EXPIRES_KEY, response.expires_at);
      }),
      map((response) => response.guest_session_id),
    );
  }

  /**
   * Gets detailed information about a specific movie by its ID.
   * @param movieID The ID of the movie to fetch details for.
   */
  getMovieDetails(movieID: string): Observable<MovieDetails> {
    return this.http.get<MovieDetails>(`${environment.tmdb.baseUrl}/movie/${movieID}`, {
      params: this.params,
    });
  }

  /**
   * Gets movies based on the provided search query.
   * @param query The search query string.
   */
  getMovies(query: string, page: number): Observable<ApiResponse<Movie>> {
    const params = this.params
      .set('query', query)
      .set('page', page.toString());

    return this.http.get<ApiResponse<Movie>>(`${environment.tmdb.baseUrl}/search/movie`, { params });
  }

  /**
   * Check if the stored guest session is valid.
   */
  private isSessionValid(): boolean {
    const expiresAt = this.storage.getItem(this.EXPIRES_KEY);

    if (!expiresAt) {
      return false;
    }

    const expirationTime = new Date(expiresAt).getTime();

    return new Date().getTime() < expirationTime;
  }

  /**
   * Ensure a guest session and rate the movie using that guest session.
   */
  rateMovieAsGuest(movieID: string, value: number): Observable<RatingResponse> {
    return this.ensureGuestSession()
      .pipe(
        switchMap((guestId) =>
          this.http.post<RatingResponse>(
            `${environment.tmdb.baseUrl}/movie/${movieID}/rating`,
            { value },
            { params: this.params.set('guest_session_id', guestId) }
          ).pipe(
            tap((response) => {
              if (!response.success) {
                throw new Error(response.status_message);
              }
            })
          )
        )
      );
  }

}
