import { TestBed } from '@angular/core/testing';

import { LocalStorageService } from './local-storage.service';
import { Movie, UserCollection } from '../models';

describe('LocalStorageService', () => {
  let service: LocalStorageService;
  let originalCrypto: Crypto | undefined;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalStorageService);
    localStorage.clear();

    originalCrypto = globalThis.crypto;
    if (!globalThis.crypto) {
      (globalThis as unknown as { crypto: Crypto }).crypto = {
        randomUUID: () => '00000000-0000-4000-8000-000000000001',
      } as any;
    }

    spyOn(globalThis.crypto, 'randomUUID').and.returnValue(
      '00000000-0000-4000-8000-000000000001',
    );
  });

  afterEach(() => {
    localStorage.clear();
    if (!originalCrypto) {
      delete (globalThis as { crypto?: Crypto }).crypto;
    }
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#saveCollection', () => {
    it('should save a collection with generated id', () => {
      service.saveCollection({
        title: 'My List',
        description: 'Desc',
      } as UserCollection);

      const collections = service.collections;
      expect(collections.length).toBe(1);
      expect(collections[0].id).toBe('00000000-0000-4000-8000-000000000001');
      expect(collections[0].movies).toEqual([]);
    });
  });

  describe('#addMoviesToCollection', () => {
    it('should add unique movies to a collection', () => {
      const initial: UserCollection = {
        id: 'c1',
        title: 'Favorites',
        description: 'Desc',
        movies: [{ id: 1, title: 'A', vote_average: 7 } as Movie],
      };
      service.collections = [initial];

      service.addMoviesToCollection('c1', [
        { id: 1, title: 'A', vote_average: 7 } as Movie,
        { id: 2, title: 'B', vote_average: 8 } as Movie,
      ]);

      const updated = service.getCollectionById('c1');
      expect(updated?.movies?.length).toBe(2);
    });
  });

  describe('#deleteMovieFromCollection', () => {
    it('should delete a movie from a collection', () => {
      const initial: UserCollection = {
        id: 'c1',
        title: 'Favorites',
        description: 'Desc',
        movies: [
          { id: 1, title: 'A', vote_average: 7 } as Movie,
          { id: 2, title: 'B', vote_average: 8 } as Movie,
        ],
      };
      service.collections = [initial];

      service.deleteMovieFromCollection('c1', 2);

      const updated = service.getCollectionById('c1');
      expect(updated?.movies?.map((m) => m.id)).toEqual([1]);
    });
  });

  describe('#deleteCollection', () => {
    it('should delete a collection', () => {
      service.collections = [
        { id: 'c1', title: 'One', description: 'Desc', movies: [] },
        { id: 'c2', title: 'Two', description: 'Desc', movies: [] },
      ];

      service.deleteCollection('c1');
      expect(service.collections.map((c) => c.id)).toEqual(['c2']);
    });
  });
});
