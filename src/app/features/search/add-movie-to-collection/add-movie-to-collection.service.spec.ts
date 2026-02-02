import { TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AddMovieToCollectionService } from './add-movie-to-collection.service';
import { AddMovieToCollectionComponent } from './add-movie-to-collection.component';
import { Movie } from '../../../core/models';

describe('AddMovieToCollectionService', () => {
  let service: AddMovieToCollectionService;
  let dialog: MatDialog;

  beforeEach(() => {
    dialog = {
      open: () => ({}) as MatDialogRef<AddMovieToCollectionComponent>,
    } as unknown as MatDialog;
    spyOn(dialog, 'open').and.returnValue(
      {} as MatDialogRef<AddMovieToCollectionComponent>,
    );

    TestBed.configureTestingModule({
      providers: [
        AddMovieToCollectionService,
        { provide: MatDialog, useValue: dialog },
      ],
    });
    service = TestBed.inject(AddMovieToCollectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#open', () => {
    it('should open dialog with movies data', () => {
      const movies: Movie[] = [{ id: 1, title: 'A', vote_average: 7 } as Movie];

      service.open(movies);

      expect(dialog.open).toHaveBeenCalledWith(
        AddMovieToCollectionComponent,
        jasmine.objectContaining({ data: { movies } }),
      );
    });
  });
});
