import { DestroyRef, Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MovieDetailsComponent } from './movie-details.component';
import { ActivatedRoute, Router } from '@angular/router';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MovieDetails, RatingResponse } from '../../core/models';

@Injectable({ providedIn: 'root' })
export class MovieDetailsService {

  /** Currently opened movie id. */
  private currentMovieId: string | null = null;

  /** Reference to the currently open movie details dialog. */
  private dialogRef: MatDialogRef<MovieDetailsComponent> | null = null;

  /**
   * @param dialog The MatDialog service for opening dialogs.
   * @param router The Router for navigation and URL manipulation.
   * @param tmdbApi The TmdbApiService for fetching movie details.
   */
  constructor(
    private dialog: MatDialog,
    private router: Router,
    private tmdbApi: TmdbApiService
  ) { }

  /**
   * Close the movie details dialog if it is open.
   */
  close(): void {
    if (this.dialogRef) {
      this.dialogRef.close();
      this.dialogRef = null;
      this.currentMovieId = null;
    }
  }

  /**
   * Sync the movie details dialog with the route `movie` query param.
   */
  bindToRoute(route: ActivatedRoute, destroyRef: DestroyRef): void {
    route.queryParamMap
      .pipe(
        map((params) => params.get('movie')),
        distinctUntilChanged(),
        takeUntilDestroyed(destroyRef)
      )
      .subscribe((movieId) => {
        if (movieId) {
          this.open(movieId);
        } else {
          this.close();
        }
      });
  }

  /**
   * Load movie details for `movieID`.
   * @param movieID The ID of the movie to load.
   * @returns An observable of MovieDetails.
   */
  loadMovieDetails(movieID: string): Observable<MovieDetails> {
    return this.tmdbApi.getMovieDetails(movieID);
  }

  /**
   * Open the movie details dialog for `movieId`.
   * @param movieId The ID of the movie to display.
   */
  open(movieId: string): MatDialogRef<MovieDetailsComponent> {
    if (this.dialogRef && this.currentMovieId === movieId) {
      return this.dialogRef;
    }

    const ref = this.dialog.open<MovieDetailsComponent>(MovieDetailsComponent, {
      autoFocus: 'dialog',
      data: { movie: movieId },
      width: '820px',
      maxWidth: '95vw',
      panelClass: 'movie-details-dialog',
      restoreFocus: true
    });

    this.dialogRef = ref;
    this.currentMovieId = movieId;

    ref.afterClosed().subscribe(() => {
      this.dialogRef = null;
      this.currentMovieId = null;
      if (this.router) {
        const { movie, ...params } =
          this.router.routerState.snapshot.root.queryParams;

        this.router.navigate([], {
          queryParams: params,
          replaceUrl: true,
        });
      }
    });

    return ref;
  }

  /**
   * Rate a movie as a guest user.
   * @param movieID The movie id to rate.
   * @param value Rating value between 0.5 and 10.
   * @returns An observable of the API response.
   */
  rateAsGuest(movieID: string, value: number): Observable<RatingResponse> {
    return this.tmdbApi.rateMovieAsGuest(movieID, value);
  }
}
