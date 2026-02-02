import { Component, OnInit } from '@angular/core';
import { SearchInputComponent } from "./search-input/search-input.component";
import { SearchMoviesListComponent } from "./search-movies-list/search-movies-list.component";
import { PageEvent } from '@angular/material/paginator';
import { SearchService } from './search.service';
import { Movie } from '../../core/models';

@Component({
  selector: 'app-search',
  imports: [
    SearchMoviesListComponent,
    SearchInputComponent
  ],
  providers: [SearchService],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent implements OnInit {

  /**
   * Getter for loading state from SearchService.
   */
  get loading(): boolean {
    return this.searchService.loading();
  }

  /**
   * Getter for page results from SearchService.
   */
  get pageResults():  Movie[] {
    return this.searchService.pageResults();
  }

  /**
   * Getter for current page from SearchService.
   */
  get currentPage(): number {
    return this.searchService.currentPage();
  }

  /**
   * Getter for search query from SearchService.
   */
  get searchQuery(): string {
    return this.searchService.searchQuery();
  }

  /**
   * Getter for total results from SearchService.
   */
  get totalResults(): number {
    return this.searchService.totalResults();
  }

  /**
   * @param searchService The SearchService to handle search logic.
   */
  constructor(
    private searchService: SearchService,
  ) { }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.searchService.init();
  }

  /**
   * Opens the add to collection dialog with selected movies.
   * @param movies The movies to add to a collection.
   */
  onAddToCollection(movies: Movie[]): void {
    this.searchService.openAddToCollectionDialog(movies);
  }

  /**
   * Handles page change events from the paginator.
   * @param event The page event containing new page index and size.
   */
  onPageChange(event: PageEvent): void {
    this.searchService.onPageChange(event);
  }

  /**
   * Sets the current search query.
   * @param event The search query string.
   */
  search(event: string): void {
    this.searchService.applySearch(event);
  }

}
