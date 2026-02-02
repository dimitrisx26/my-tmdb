import { SelectionModel } from '@angular/cdk/collections';
import { ChangeDetectionStrategy, Component, ElementRef, effect, input, InputSignal, output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Movie } from '../../../core/models';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { RouterLink } from "@angular/router";
import { MatButtonModule } from '@angular/material/button';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-search-movies-list',
  imports: [
    // Angular
    CommonModule,
    RouterLink,

    // Material
    MatButtonModule,
    MatCheckboxModule,
    MatChipsModule,
    MatPaginatorModule,
    MatProgressSpinnerModule,
    MatTableModule
],
  templateUrl: './search-movies-list.component.html',
  styleUrl: './search-movies-list.component.scss'
})
export class SearchMoviesListComponent {
  /**
   * MatTable data source bound to the table.
   */
  dataSource = new MatTableDataSource<Movie>([]);

  /**
   * Columns displayed in the table, order preserved.
   */
  displayedColumns: string[] = ['select', 'poster_path', 'title', 'vote_average'];

  /**
   * Input signal controlling the loading indicator state.
   */
  loading = input<boolean>(false);

  /**
   * Output event emitted when a movie is to be added to collections.
   */
  onAddToCollection = output<Movie[]>();

  /**
   * Output event emitted when the paginator triggers a page change.
   */
  pageChange = output<PageEvent>();

  /**
   * Input signal for the current page index.
   */
  pageIndex = input<number>(0);


  /**
   * Input signal containing the results for the current page.
   */
  pageResults: InputSignal<Movie[]> = input<Movie[]>([]);

  /**
   * Selection model for multi-selecting movies.
   */
  selection = new SelectionModel<Movie>(true, []);

  /**
   * Input signal containing the total number of results across all pages.
   */
  totalResults = input<number>(0);

  /**
   * Reference to the MatPaginator component.
   */
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /**
   * Reference to the scrollable table container.
   */
  @ViewChild('tableWrapper') tableWrapper!: ElementRef<HTMLDivElement>;

  /**
   * Setup reactive effect: update `dataSource.data` whenever `pageResults` changes.
   */
  constructor() {
    effect(() => {
      this.dataSource.data = [...this.pageResults() || []];
      this.resetTableScroll();
    });
  }

  /**
   * Emits selected movies to be added to a collection.
   */
  addSelectedToCollection(): void {
    if (!this.selection.hasValue()) {
      return;
    }

    this.onAddToCollection.emit([...this.selection.selected]);
  }

  /**
   * Whether there is at least one selected movie.
   */
  hasSelection(): boolean {
    return this.selection.hasValue();
  }

  /**
   * Whether all rows on the current page are selected.
   */
  isAllSelected(): boolean {
    const rows = this.dataSource.data;

    return rows.length > 0 && rows.every((row) => this.selection.isSelected(row));
  }

  /**
   * Whether there is at least one selected movie on the current page.
   */
  hasSelectionOnPage(): boolean {
    const rows = this.dataSource.data;

    return rows.some((row) => this.selection.isSelected(row));
  }

  /**
   * Handles page change events from the paginator and emits them.
   * @param event The page event containing new page index and size.
   */
  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
    this.resetTableScroll();
  }

  /**
   * Reset scroll position for the table container.
   */
  private resetTableScroll(): void {
    const wrapper = this.tableWrapper?.nativeElement;

    if (wrapper) {
      wrapper.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /**
   * Toggle all rows selected/cleared.
   */
  toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.deselect(...this.dataSource.data);
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /**
   * Toggle selection for a single movie.
   * @param movie The movie to toggle.
   */
  toggleRow(movie: Movie): void {
    this.selection.toggle(movie);
  }
}
