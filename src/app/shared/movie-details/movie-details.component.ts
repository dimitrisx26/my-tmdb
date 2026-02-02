import { Component, Inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSliderModule } from '@angular/material/slider';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MovieDetails } from '../../core/models';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MovieDetailsService } from './movie-details.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { CommonModule } from '@angular/common';
import { A11yModule } from '@angular/cdk/a11y';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-movie-details',
  imports: [
    // Angular
    A11yModule,
    CommonModule,

    // Material
    MatButtonModule,
    MatChipsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSliderModule,
    MatSnackBarModule,
  ],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.scss'
})
export class MovieDetailsComponent implements OnInit {

  /**
   * Signal to indicate loading state.
   */
  loading: WritableSignal<boolean> = signal(true);

  /**
   * Holds movie details data.
   */
  movie: MovieDetails | null = null;

  /**
   * Movie ID extracted from route parameters.
   */
  movieID: string = '';

  /** Current slider value for rating input. */
  ratingValue: number = 8;

  /**
   * @param data Injected data containing the movie ID.
   * @param dialogRef The MatDialogRef for controlling the dialog.
   * @param movieDetailsService The MovieDetailsService for fetching movie data.
   * @param snackBar The MatSnackBar for displaying notifications.
   */
  constructor(
    @Inject(MAT_DIALOG_DATA) private data: { movie: string },
    private dialogRef: MatDialogRef<MovieDetailsComponent>,
    private movieDetailsService: MovieDetailsService,
    private snackBar: MatSnackBar,
  ) {
    this.movieID = this.data?.movie || '';
  }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.loadDetails();
  }

  /**
   * Close the dialog.
   */
  close(): void {
    this.dialogRef.close();
  }

  /**
   * Converts runtime in minutes to a human-readable format.
   * @param runtime The runtime in minutes.
   * @returns Formatted runtime string.
   */
  formatRuntime(runtime?: number): string {
    if (!runtime) {
      return 'N/A';
    }

    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;

    return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
  }

  /**
   * Loads movie details using the service.
   */
  loadDetails(): void {
    if (!this.movieID) {
      this.loading.set(false);
      return;
    }

    this.movieDetailsService
      .loadMovieDetails(this.movieID)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (data) => {
          this.movie = data;
        },
        error: (error) => {
          console.error('Error loading movie details:', error);
        },
      });
  }

  /**
   * Rate the current movie as a guest user.
   */
  rate(): void {
    if (!this.movieID) {
      return;
    }

    this.loading.set(true);

    this.movieDetailsService
      .rateAsGuest(this.movieID, this.ratingValue)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.snackBar.open('Rating submitted', 'Close', { duration: 2500 });
          this.loadDetails();
        },
        error: (err: unknown) => {
          const message = err instanceof Error ? err.message : 'Failed to submit rating';
          this.snackBar.open(message, 'Close', { duration: 4000 });
        },
      });
  }

}
