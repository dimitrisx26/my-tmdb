import { CommonModule } from '@angular/common';
import { A11yModule } from '@angular/cdk/a11y';
import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule, MatSelectionListChange } from '@angular/material/list';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Movie, UserCollection } from '../../../core/models';

interface AddMovieToCollectionDialogData {
  movies: Movie[];
}

@Component({
  selector: 'app-add-movie-to-collection',
  imports: [
    // Angular
    A11yModule,
    CommonModule,

    // Material
    MatButtonModule,
    MatChipsModule,
    MatDividerModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
  ],
  templateUrl: './add-movie-to-collection.component.html',
  styleUrl: './add-movie-to-collection.component.scss'
})
export class AddMovieToCollectionComponent implements OnInit {

  /**
   * Collections available in local storage.
   */
  collections: UserCollection[] = [];

  /**
   * Movies to add to a collection.
   */
  movies: Movie[] = [];

  /**
   * Selected collection IDs.
   */
  selectedCollectionIds: string[] = [];

  /**
   * Whether there is at least one selected collection.
   */
  get hasSelectedCollection(): boolean {
    return this.selectedCollectionIds.length > 0;
  }

  /**
   * @param data The data injected into the dialog.
   * @param dialogRef The MatDialogRef for managing the dialog.
   * @param router The Router for navigation.
   * @param storageService The LocalStorageService for accessing collections.
   */
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: AddMovieToCollectionDialogData,
    private dialogRef: MatDialogRef<AddMovieToCollectionComponent>,
    private router: Router,
    private storageService: LocalStorageService
  ) {
    this.movies = this.data.movies ?? [];
  }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.loadCollections();
  }

  /**
   * Adds the movie to the selected collections.
   */
  addMoviesToSelected(): void {
    if (!this.movies.length || !this.hasSelectedCollection) {
      return;
    }

    this.selectedCollectionIds.forEach((collectionId) => {
      this.storageService.addMoviesToCollection(collectionId, this.movies);
    });

    this.dialogRef.close();
  }

  /**
   * Closes the dialog.
   */
  close(): void {
    this.dialogRef.close();
  }

  /**
   * Navigates to the collection creation page and closes the dialog.
   */
  createCollection(): void {
    this.router.navigate(['/collections/create']);
    this.dialogRef.close();
  }

  /**
   * Checks if the collection contains the movie.
   * @param collection The UserCollection to check.
   * @returns True if the collection contains the movie, false otherwise.
   */
  getCollectionMatchCount(collection: UserCollection): number {
    if (!this.movies.length || !collection.movies?.length) {
      return 0;
    }

    const selectedIds = new Set(this.movies.map((movie) => movie.id));

    return collection.movies.reduce((count, movie) =>
      selectedIds.has(movie.id) ? count + 1 : count, 0);
  }

  /**
   * Handles selection changes in the collection list.
   * @param event The checkbox event.
   */
  onSelectionChange(event: MatSelectionListChange): void {
    const selectedOptions = event.source.selectedOptions.selected;

    this.selectedCollectionIds = selectedOptions
      .map((option) => option.value as string)
      .filter(Boolean);
  }

  /**
   * Loads the collections from local storage.
   */
  private loadCollections(): void {
    this.collections = this.storageService.collections;
  }
}
