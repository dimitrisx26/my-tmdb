import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { MovieDetailsComponent } from './movie-details.component';
import { MovieDetailsService } from './movie-details.service';
import { MatSnackBar } from '@angular/material/snack-bar';

describe('MovieDetailsComponent', () => {
  let component: MovieDetailsComponent;
  let fixture: ComponentFixture<MovieDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieDetailsComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { movie: '1' } },
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MatSnackBar, useValue: { open: () => undefined } },
        provideRouter([]),
        {
          provide: MovieDetailsService,
          useValue: {
            loadMovieDetails: () =>
              of({
                id: 1,
                title: 'A',
                vote_average: 7,
                vote_count: 1,
                budget: 0,
                revenue: 0,
              }),
            rateAsGuest: () => of({ success: true }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MovieDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
