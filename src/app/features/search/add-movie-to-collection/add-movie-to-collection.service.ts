import { Injectable } from '@angular/core';
import { AddMovieToCollectionComponent } from './add-movie-to-collection.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Movie } from '../../../core/models';

@Injectable({
  providedIn: 'root',
})
export class AddMovieToCollectionService {
  /**
   * @param dialog The MatDialog service for opening dialogs.
   */
  constructor(private dialog: MatDialog) {}

  /**
   * Open the add movies to collection dialog for the given movies.
   * @param movies The Movie objects to add to a collection.
   */
  open(movies: Movie[]): MatDialogRef<AddMovieToCollectionComponent> {
    const ref = this.dialog.open<AddMovieToCollectionComponent>(
      AddMovieToCollectionComponent, {
        autoFocus: 'dialog',
        data: { movies },
        width: '820px',
        maxWidth: '95vw',
        panelClass: 'movie-details-dialog',
        restoreFocus: true
      },
    );

    return ref;
  }
}
