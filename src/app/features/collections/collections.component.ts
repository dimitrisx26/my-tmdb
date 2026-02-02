import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { CollectionsListComponent } from './collections-list/collections-list.component';
import { Router } from '@angular/router';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { UserCollection } from '../../core/models';

@Component({
  selector: 'app-collections',
  imports: [
    CommonModule,
    MatButtonModule,
    CollectionsListComponent
  ],
  templateUrl: './collections.component.html',
  styleUrl: './collections.component.scss'
})
export class CollectionsComponent implements OnInit {

  /**
   * Array of user collections.
   */
  collections: UserCollection[] = [];

  /**
   * @param router Router instance for navigation.
   * @param storageService LocalStorageService instance for accessing collections.
   */
  constructor(
    private router: Router,
    private storageService: LocalStorageService
  ) { }

  /**
   * Initializes the component.
   */
  ngOnInit(): void {
    this.loadCollections();
  }

  /**
   * Loads the user's collections from local storage.
   */
  loadCollections() {
    this.collections = this.storageService.collections;
  }

  /**
   * Handler for the "Create collection" button click event.
   * Navigates to the collection creation page.
   */
  onCreateCollection(): void {
    this.router.navigate(['/collections/create']);
  }
}