import { DestroyRef, Injectable } from '@angular/core';
import { signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import {
  catchError,
  distinctUntilChanged,
  finalize,
  map,
  switchMap,
} from 'rxjs/operators';
import { PageEvent } from '@angular/material/paginator';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Movie, ApiResponse } from '../../core/models';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AddMovieToCollectionService } from './add-movie-to-collection/add-movie-to-collection.service';

@Injectable()
export class SearchService {

  /**
   * Signal to hold the current page number.
   */
  currentPage: WritableSignal<number> = signal(1);

  /**
   * Signal to indicate loading state.
   */
  loading: WritableSignal<boolean> = signal(false);

  /**
   * Signal to hold the search results.
   */
  pageResults: WritableSignal<Movie[]> = signal([]);

  /**
   * Signal to hold the current search query.
   */
  searchQuery: WritableSignal<string> = signal('');

  /**
   * Signal to hold the total number of results.
   */
  totalResults: WritableSignal<number> = signal(0);

  /**
   * @param addToCollection The AddMovieToCollectionService for adding movies to collections.
   * @param destroyRef The DestroyRef to manage unsubscription.
   * @param route The ActivatedRoute to access route parameters.
   * @param router The Router to navigate and manipulate URL.
   * @param tmdbApi The TmdbApiService for fetching search results.
   */
  constructor(
    private addToCollection: AddMovieToCollectionService,
    private destroyRef: DestroyRef,
    private route: ActivatedRoute,
    private router: Router,
    private tmdbApi: TmdbApiService,
  ) { }

  /**
   * Applies a new search query.
   * @param query The search query string.
   */
  applySearch(query: string): void {
    this.router.navigate([], {
      queryParams: { q: query, page: 1 },
      queryParamsHandling: 'merge',
    });
  }

  /**
   * Initializes the search service by subscribing to route query parameters.
   * Fetches search results and updates signals accordingly.
   */
  init(): void {
    const params$ = this.route.queryParamMap.pipe(
      map((params) => ({
        q: params.get('q') || '',
        page: Number(params.get('page') || 1),
      })),
      takeUntilDestroyed(this.destroyRef),
    );
    const emptyResponse: ApiResponse<Movie> = { results: [], total_results: 0 };

    // Search handling
    params$
      .pipe(
        distinctUntilChanged((a, b) => a.q === b.q && a.page === b.page),
        switchMap(({ q, page }) => {
          this.searchQuery.set(q);
          this.currentPage.set(page);
          this.loading.set(true);

          if (!this.searchQuery().length) {
            this.loading.set(false);
            return of(emptyResponse);
          }

          return this.tmdbApi.getMovies(q, page).pipe(
            catchError((err) => {
              console.error('SearchService.getMovies error', err);
              return of(emptyResponse);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
      )
      .subscribe((response: ApiResponse<Movie>) => {
        this.pageResults.set(response.results || []);
        this.totalResults.set(response.total_results || 0);
      });
  }

  /**
   * Handles page change events from the paginator.
   * @param event The page event containing new page index and size.
   */
  onPageChange(event: PageEvent): void {
    this.router.navigate([], {
      queryParams: { page: event.pageIndex + 1 },
      queryParamsHandling: 'merge',
    });
  }

  /**
   * Opens the add to collection dialog for movies.
   * @param movies The Movie objects to add to a collection.
   */
  openAddToCollectionDialog(movies: Movie[]): void {
    this.addToCollection.open(movies);
  }

}
