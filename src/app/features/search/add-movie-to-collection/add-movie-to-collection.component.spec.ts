import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideRouter } from '@angular/router';
import { AddMovieToCollectionComponent } from './add-movie-to-collection.component';
import { LocalStorageService } from '../../../core/services/local-storage.service';

describe('AddMovieToCollectionComponent', () => {
  let component: AddMovieToCollectionComponent;
  let fixture: ComponentFixture<AddMovieToCollectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMovieToCollectionComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { movies: [] } },
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: LocalStorageService, useValue: { collections: [] } },
        provideRouter([])
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddMovieToCollectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
