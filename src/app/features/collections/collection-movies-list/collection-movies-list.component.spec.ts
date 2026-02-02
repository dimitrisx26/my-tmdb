import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { CollectionMoviesListComponent } from './collection-movies-list.component';
import { LocalStorageService } from '../../../core/services/local-storage.service';

describe('CollectionMoviesListComponent', () => {
  let component: CollectionMoviesListComponent;
  let fixture: ComponentFixture<CollectionMoviesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectionMoviesListComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 'c1' })),
            snapshot: { paramMap: convertToParamMap({ id: 'c1' }) },
          },
        },
        provideRouter([]),
        {
          provide: LocalStorageService,
          useValue: {
            getCollectionById: () => undefined,
            deleteMovieFromCollection: () => undefined,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CollectionMoviesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
