import { DestroyRef, Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieDetailsService } from '../../shared/movie-details/movie-details.service';

@Injectable({ providedIn: 'root' })
export class RouterEffectsService {

  /** Flag indicating whether the service has been initialized. */
  private initialized = false;

  /**
   * @param movieDetails The MovieDetailsService to handle movie details dialogs.
   * @param route The ActivatedRoute to access route parameters.
   * @param destroyRef The DestroyRef to manage unsubscription.
   */
  constructor(
    private movieDetails: MovieDetailsService,
    private route: ActivatedRoute,
    private destroyRef: DestroyRef
  ) { }

  /**
   * Initializes the router effects service.
   * Binds the movie details dialog to the route parameters.
   */
  init(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
    this.movieDetails.bindToRoute(this.route, this.destroyRef);
  }
}
