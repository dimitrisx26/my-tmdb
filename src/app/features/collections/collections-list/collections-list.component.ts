import { ChangeDetectionStrategy, Component, effect, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserCollection } from '../../../core/models';
import { RouterLink } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-collections-list',
  imports: [
    // Angular
    CommonModule,
    RouterLink,

    // Material
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatTooltipModule
],
  templateUrl: './collections-list.component.html',
  styleUrl: './collections-list.component.scss'
})
export class CollectionsListComponent {

  /**
   * Data to display in the list.
   */
  collections = input<UserCollection[]>([]);

  /**
   * MatTable data source bound to the table.
   */
  dataSource = new MatTableDataSource<UserCollection>([]);

  /**
   * Columns displayed in the table, order preserved.
   */
  displayedColumns: string[] = ['title', 'description', 'movieCount', 'actions'];

  /**
   * Input signal containing the total number of results across all pages.
   */
  totalResults = input<number>(0);

  /**
   * @param storageService Service for managing local storage operations.
   */
  constructor(
    private storageService: LocalStorageService
  ) {
    effect(() => {
      const collections = this.collections() || [];
      if (this.dataSource.data !== collections) {
        this.dataSource.data = collections;
      }
    });
  }

  /**
   * Deletes a collection by its ID.
   * @param collectionId The ID of the collection to delete.
   */
  deleteCollection(collectionId: string): void {
    this.storageService.deleteCollection(collectionId);
    this.dataSource.data = this.storageService.collections;
  }

}