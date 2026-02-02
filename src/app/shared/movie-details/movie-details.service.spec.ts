import { TestBed } from '@angular/core/testing';
import { MovieDetailsService } from './movie-details.service';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MovieDetailsComponent } from './movie-details.component';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { TmdbApiService } from '../../core/services/tmdb-api.service';
import { DestroyRef } from '@angular/core';
import { TestScheduler } from 'rxjs/testing';

describe('MovieDetailsService', () => {
  let service: MovieDetailsService;
  let dialog: MatDialog;
  let router: Router;
  let testScheduler: TestScheduler;

  beforeEach(() => {
    const dialogRefStub = {
      afterClosed: () => {
        throw new Error('not mocked');
      },
      close: () => undefined,
    } as unknown as MatDialogRef<MovieDetailsComponent>;

    dialog = { open: () => dialogRefStub } as unknown as MatDialog;
    router = {
      navigate: () => Promise.resolve(true),
      routerState: {
        snapshot: { root: { queryParams: { movie: '1', q: 'abc' } } },
      },
    } as unknown as Router;

    spyOn(dialog, 'open').and.returnValue(dialogRefStub);
    spyOn(router, 'navigate');

    testScheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });

    const tmdbApi = jasmine.createSpyObj('TmdbApiService', [
      'getMovieDetails',
      'rateMovieAsGuest',
    ]);

    TestBed.configureTestingModule({
      providers: [
        MovieDetailsService,
        { provide: MatDialog, useValue: dialog },
        { provide: Router, useValue: router },
        { provide: TmdbApiService, useValue: tmdbApi },
      ],
    });

    service = TestBed.inject(MovieDetailsService);
  });

  describe('#open', () => {
    it('should open dialog and cleanup query params on close', () => {
      testScheduler.run(({ cold, flush }) => {
        const dialogRef = {
          afterClosed: () => cold('(a|)', { a: null }),
          close: () => undefined,
        } as unknown as MatDialogRef<MovieDetailsComponent>;

        (dialog.open as jasmine.Spy).and.returnValue(dialogRef);

        service.open('1');

        expect(dialog.open).toHaveBeenCalledWith(
          MovieDetailsComponent,
          jasmine.objectContaining({
            data: { movie: '1' },
          }),
        );

        flush();

        expect(router.navigate).toHaveBeenCalledWith([], {
          queryParams: { q: 'abc' },
          replaceUrl: true,
        });
      });
    });
  });

  describe('#bindToRoute', () => {
    it('should bind to route query params and open/close dialog', () => {
      const queryParamSubject = new BehaviorSubject(convertToParamMap({}));
      const route = {
        queryParamMap: queryParamSubject.asObservable(),
      } as ActivatedRoute;
      const destroyRef = {
        onDestroy: (_callback: () => void) => {
          return;
        },
      } as unknown as DestroyRef;

      spyOn(service, 'open');
      spyOn(service, 'close');

      service.bindToRoute(route, destroyRef);

      queryParamSubject.next(convertToParamMap({ movie: '10' }));
      expect(service.open).toHaveBeenCalledWith('10');

      queryParamSubject.next(convertToParamMap({}));
      expect(service.close).toHaveBeenCalled();
    });
  });
});
