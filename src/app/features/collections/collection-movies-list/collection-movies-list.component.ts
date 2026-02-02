import { Component, DestroyRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { Movie, UserCollection } from '../../../core/models';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-collection-movies-list',
  imports: [
    // Angular
    CommonModule,
    RouterLink,

    // Material
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: './collection-movies-list.component.html',
  styleUrl: './collection-movies-list.component.scss'
})
export class CollectionMoviesListComponent implements OnInit {

  /**
   * The user collection being displayed.
   */
  collection: UserCollection | undefined;

  /**
   * MatTable data source bound to the table.
   */
  dataSource = new MatTableDataSource<Movie>([]);

  /**
   * Columns displayed in the table, order preserved.
   */
  displayedColumns: string[] = ['poster_path', 'title', 'vote_average', 'actions'];

  /**
   * @param destroyRef The DestroyRef for managing component destruction.
   * @param route The ActivatedRoute to access route parameters.
   * @param storageService The LocalStorageService for managing user collections.
   */
  constructor(
    private destroyRef: DestroyRef,
    private route: ActivatedRoute,
    private storageService: LocalStorageService
  ) { }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.subscribeToRouteParams();
  }

  /**
   * Deletes a movie from the current collection.
   * @param movieId The ID of the movie to delete.
   */
  deleteMovie(movieId: number): void {
    if (!this.collection || !this.collection.id) {
      return;
    }

    this.storageService.deleteMovieFromCollection(this.collection.id, movieId);

    const collectionId = this.route.snapshot.paramMap.get('id');

    this.loadCollectionMovies(collectionId);
  }

  /**
   * Loads the movies from the user collection based on the route parameter.
   */
  private loadCollectionMovies(collectionId: string | null): void {
    if (!collectionId) {
      this.collection = undefined;
      this.dataSource.data = [];
      return;
    }

    const collection = this.storageService.getCollectionById(collectionId);

    if (collection && collection.movies) {
      this.collection = collection;
      this.dataSource.data = collection.movies;
    }
    else {
      this.collection = undefined;
      this.dataSource.data = [];
    }
  }

  /**
   * Subscribes to route params and loads collection movies.
   */
  private subscribeToRouteParams(): void {
    this.route.paramMap
      .pipe(
        map((params) => params.get('id')),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((collectionId) => this.loadCollectionMovies(collectionId));
  }

}
