import { TestBed } from '@angular/core/testing';
import { HttpClient, HttpParams } from '@angular/common/http';
import { TmdbApiService } from './tmdb-api.service';
import { LocalStorageService } from './local-storage.service';
import { GuestSessionResponse, RatingResponse } from '../models';
import { TestScheduler } from 'rxjs/testing';

describe('TmdbApiService', () => {
  let service: TmdbApiService;
  let http: HttpClient;
  let storage: LocalStorageService;
  let testScheduler: TestScheduler;

  beforeEach(() => {
    http = {
      get: () => {
        throw new Error('not mocked');
      },
      post: () => {
        throw new Error('not mocked');
      },
    } as unknown as HttpClient;
    storage = {
      getItem: () => null,
      setItem: () => undefined,
    } as unknown as LocalStorageService;

    spyOn(http, 'get');
    spyOn(http, 'post');
    spyOn(storage, 'getItem');
    spyOn(storage, 'setItem');

    testScheduler = new TestScheduler((actual, expected) => {
      expect(actual).toEqual(expected);
    });

    TestBed.configureTestingModule({
      providers: [
        TmdbApiService,
        { provide: HttpClient, useValue: http },
        { provide: LocalStorageService, useValue: storage },
      ],
    });
    service = TestBed.inject(TmdbApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#ensureGuestSession', () => {
    it('should reuse stored guest session when valid', () => {
      const future = new Date(Date.now() + 60_000).toISOString();
      (storage.getItem as jasmine.Spy).and.callFake((key: string) => {
        if (key.includes('guest_session_id')) return 'g1';
        if (key.includes('expires_at')) return future;
        return null;
      });

      testScheduler.run(({ flush }) => {
        service.ensureGuestSession().subscribe((guestId) => {
          expect(guestId).toBe('g1');
          expect(http.get).not.toHaveBeenCalled();
        });
        flush();
      });
    });
  });

  describe('#rateMovieAsGuest', () => {
    it('should rate movie using guest session id', () => {
      const response: GuestSessionResponse = {
        success: true,
        guest_session_id: 'g2',
        expires_at: new Date(Date.now() + 60_000).toISOString(),
      } as GuestSessionResponse;

      testScheduler.run(({ cold, flush }) => {
        (http.get as jasmine.Spy).and.returnValue(
          cold('(a|)', { a: response }),
        );
        (http.post as jasmine.Spy).and.returnValue(
          cold('(a|)', { a: { success: true } as RatingResponse }),
        );

        service.rateMovieAsGuest('10', 8).subscribe(() => {
          expect(http.post).toHaveBeenCalled();
          const call = (http.post as jasmine.Spy).calls.mostRecent();
          const options = call.args[2] as { params: HttpParams };
          expect(call.args[0]).toContain('/movie/10/rating');
          expect(options.params.get('guest_session_id')).toBe('g2');
        });

        flush();
      });
    });
  });
});
