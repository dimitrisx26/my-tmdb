import { TestBed } from '@angular/core/testing';
import { SearchService } from './search.service';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { AddMovieToCollectionService } from './add-movie-to-collection/add-movie-to-collection.service';
import { DestroyRef } from '@angular/core';
import { ApiResponse, Movie } from '../../core/models';
import { TestScheduler } from 'rxjs/testing';

describe('SearchService', () => {
  let service: SearchService;
  let queryParamSubject: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  let tmdbApi: TmdbApiService;
  let router: Router;
  let addMovieToCollection: AddMovieToCollectionService;
  let testScheduler: TestScheduler;

  beforeEach(() => {
    queryParamSubject = new BehaviorSubject(convertToParamMap({}));

    tmdbApi = {
      getMovies: () => {
        throw new Error('not mocked');
      },
    } as unknown as TmdbApiService;
    router = { navigate: () => Promise.resolve(true) } as unknown as Router;
    addMovieToCollection = {
      open: () => undefined,
    } as unknown as AddMovieToCollectionService;

    spyOn(tmdbApi, 'getMovies');
    spyOn(router, 'navigate');
    spyOn(addMovieToCollection, 'open');

    const destroyRefStub = {
      onDestroy: (_callback: () => void) => {
        return;
      },
    } as unknown as DestroyRef;

    testScheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });

    TestBed.configureTestingModule({
      providers: [
        SearchService,
        {
          provide: ActivatedRoute,
          useValue: { queryParamMap: queryParamSubject.asObservable() },
        },
        { provide: Router, useValue: router },
        { provide: TmdbApiService, useValue: tmdbApi },
        {
          provide: AddMovieToCollectionService,
          useValue: addMovieToCollection,
        },
        { provide: DestroyRef, useValue: destroyRefStub },
      ],
    });

    service = TestBed.inject(SearchService);
  });

  describe('#applySearch', () => {
    it('should apply search and update query params', () => {
      service.applySearch('batman');

      expect(router.navigate).toHaveBeenCalledWith([], {
        queryParams: { q: 'batman', page: 1 },
        queryParamsHandling: 'merge',
      });
    });
  });

  describe('#init', () => {
    it('should fetch movies on query param changes', () => {
      const response: ApiResponse<Movie> = {
        results: [{ id: 1, title: 'A', vote_average: 7 } as Movie],
        total_results: 1,
      };

      testScheduler.run(({ cold, flush }) => {
        (tmdbApi.getMovies as jasmine.Spy).and.returnValue(
          cold('(a|)', { a: response }),
        );

        service.init();
        queryParamSubject.next(convertToParamMap({ q: 'test', page: '1' }));
        flush();

        expect(tmdbApi.getMovies).toHaveBeenCalledWith('test', 1);
        expect(service.pageResults()).toEqual(response.results);
        expect(service.totalResults()).toBe(1);
      });
    });
  });
});
