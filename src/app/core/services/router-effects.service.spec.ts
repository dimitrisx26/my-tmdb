import { TestBed } from '@angular/core/testing';
import { RouterEffectsService } from './router-effects.service';
import { ActivatedRoute } from '@angular/router';
import { DestroyRef } from '@angular/core';
import { MovieDetailsService } from '../../shared/movie-details/movie-details.service';

describe('RouterEffectsService', () => {
  let service: RouterEffectsService;
  let movieDetails: jasmine.SpyObj<MovieDetailsService>;

  beforeEach(() => {
    movieDetails = jasmine.createSpyObj('MovieDetailsService', ['bindToRoute']);

    const destroyRefStub = {
      onDestroy: (_callback: () => void) => {
        return;
      },
    } as unknown as DestroyRef;

    TestBed.configureTestingModule({
      providers: [
        RouterEffectsService,
        { provide: MovieDetailsService, useValue: movieDetails },
        { provide: ActivatedRoute, useValue: { queryParamMap: {} } },
        { provide: DestroyRef, useValue: destroyRefStub },
      ],
    });

    service = TestBed.inject(RouterEffectsService);
  });

  it('should bind to route once on init', () => {
    service.init();
    service.init();

    expect(movieDetails.bindToRoute).toHaveBeenCalledTimes(1);
  });
});
