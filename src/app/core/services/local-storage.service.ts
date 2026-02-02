import { Injectable } from '@angular/core';
import { Movie, UserCollection } from '../models';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {

  /**
   * Safely read from localStorage.
   */
  getItem(key: string): string | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }

    return localStorage.getItem(key);
  }

  /**
   * Safely write to localStorage.
   */
  setItem(key: string, value: string): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.setItem(key, value);
  }

  /**
   * Safely remove from localStorage.
   */
  removeItem(key: string): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    localStorage.removeItem(key);
  }

  /**
   * Retrieves the user's collections from local storage.
   * @returns An array of UserCollection objects.
   */
  get collections(): UserCollection[] {
    const stored = this.getItem('collections');

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored);
    } catch (error) {
      console.error('Data corruption in local storage', error);
      return [];
    }
  }

  /**
   * Saves the user's collections to local storage.
   * @param value An array of UserCollection objects to save.
   */
  set collections(value: UserCollection[]) {
    this.setItem('collections', JSON.stringify(value));
  }

  constructor() { }

  /**
   * Adds multiple movies to a specific collection.
   * @param collectionId The ID of the collection to update.
   * @param movies The Movie objects to add to the collection.
   */
  addMoviesToCollection(collectionId: string, movies: Movie[]): void {
    const updatedCollections = this.collections.map((collection) => {
      if (collection.id !== collectionId) {
        return collection;
      }

      const existingMovies = collection.movies ? [...collection.movies] : [];
      const existingIds = new Set(existingMovies.map((movie) => movie.id));
      const uniqueToAdd = movies.filter((movie) => !existingIds.has(movie.id));

      return {
        ...collection,
        movies: [...existingMovies, ...uniqueToAdd],
      } as UserCollection;
    });

    this.collections = updatedCollections;
  }

  /**
   * Deletes a collection from local storage by its ID.
   * @param collectionId The ID of the collection to delete.
   */
  deleteCollection(collectionId: string): void {
    const updatedCollections = this.collections.filter(
      (collection) => collection.id !== collectionId
    );

    this.collections = updatedCollections;
  }

  /**
   * Deletes a movie from a specific collection.
   * @param collectionId The ID of the collection.
   * @param movieId The ID of the movie to delete.
   */
  deleteMovieFromCollection(collectionId: string, movieId: number): void {
    const updatedCollections = this.collections.map((collection) => {
      if (collection.id !== collectionId) {
        return collection;
      }

      const movies = collection.movies?.filter((movie) => movie.id !== movieId);

      return {
        ...collection,
        movies,
      } as UserCollection;
    });

    this.collections = updatedCollections;
  }

  /**
   * Retrieves a collection by its ID.
   * @param collectionId The ID of the collection to retrieve.
   * @returns The UserCollection object if found, otherwise undefined.
   */
  getCollectionById(collectionId: string): UserCollection | undefined {
    return this.collections.find(
      (collection) => collection.id === collectionId
    );
  }

  /**
   * Saves a new collection to local storage.
   * @param collection The UserCollection object to save.
   */
  saveCollection(collection: UserCollection): void {
    const updatedCollections = this.collections;
    const enrichedCollection = {
      id: crypto.randomUUID(),
      title: collection.title,
      description: collection.description,
      movies: [],
    };

    updatedCollections.push(enrichedCollection);
    this.collections = updatedCollections;
  }

}
